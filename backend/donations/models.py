from django.db import models

from config.base_models import TimeStampedUUIDModel


class Donation(TimeStampedUUIDModel):
    class Status(models.TextChoices):
        PENDING = 'pending', 'Pending'
        PAID = 'paid', 'Paid'
        FAILED = 'failed', 'Failed'

    donor_name = models.CharField(max_length=160, blank=True)
    donor_email = models.EmailField(blank=True)
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    currency = models.CharField(max_length=10, default='USD')
    provider = models.CharField(max_length=50, default='stripe')
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PENDING)
    receipt_number = models.CharField(max_length=80, blank=True)
    message = models.TextField(blank=True)

    def __str__(self):
        return f'{self.amount} {self.currency}'
