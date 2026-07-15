import os
import requests

from rest_framework import permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView


GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions'


class ChatbotView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        api_key = os.getenv('GROQ_API_KEY')
        if not api_key:
            return Response({'detail': 'GROQ_API_KEY is not configured.'}, status=status.HTTP_503_SERVICE_UNAVAILABLE)

        message = request.data.get('message', '').strip()
        locale = request.data.get('locale', 'en')
        if not message:
            return Response({'detail': 'Message is required.'}, status=status.HTTP_400_BAD_REQUEST)

        system_prompt = (
            'You are the PATU Eco Innovation project assistant. '
            'Answer questions about the sustainable development platform, '
            'its projects, volunteer applications, donations, news, gallery, team, and contact options. '
            'Keep answers concise, helpful, and friendly. '
            f'If the user asks about language, respond in locale {locale}.'
        )

        payload = {
            'model': os.getenv('GROQ_MODEL', 'llama-3.1-70b-versatile'),
            'messages': [
                {'role': 'system', 'content': system_prompt},
                {'role': 'user', 'content': message}
            ],
            'temperature': 0.4,
            'max_tokens': 500
        }

        response = requests.post(
            GROQ_URL,
            headers={
                'Authorization': f'Bearer {api_key}',
                'Content-Type': 'application/json'
            },
            json=payload,
            timeout=30
        )
        if not response.ok:
            return Response(
                {'detail': 'Groq request failed.', 'status_code': response.status_code},
                status=status.HTTP_502_BAD_GATEWAY
            )

        data = response.json()
        reply = data.get('choices', [{}])[0].get('message', {}).get('content', 'I could not generate a response.')
        return Response({'reply': reply}, status=status.HTTP_200_OK)
