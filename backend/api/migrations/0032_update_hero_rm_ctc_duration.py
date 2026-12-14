from django.db import migrations

PROGRAM_NAME = 'Hero Housing Finance Pragati Program - Relationship Manager'
NEW_DETAILS = 'CTC of up to ₹3.6 LPA*'
OLD_DETAILS = 'CTC of ₹3.6 LPA* + incentives'
NEW_DURATION = '15-days program'
OLD_DURATION = '1-month program'


def forwards(apps, schema_editor):
    QuizProgram = apps.get_model('api', 'QuizProgram')
    QuizProgram.objects.filter(name=PROGRAM_NAME).update(
        details=NEW_DETAILS,
        duration=NEW_DURATION,
    )


def backwards(apps, schema_editor):
    QuizProgram = apps.get_model('api', 'QuizProgram')
    QuizProgram.objects.filter(name=PROGRAM_NAME).update(
        details=OLD_DETAILS,
        duration=OLD_DURATION,
    )


class Migration(migrations.Migration):

    dependencies = [
        ('api', '0031_bid_podcast_guest_submission'),
    ]

    operations = [
        migrations.RunPython(forwards, backwards),
    ]
