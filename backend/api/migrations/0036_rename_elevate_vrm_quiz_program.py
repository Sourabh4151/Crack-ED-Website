from django.db import migrations

OLD_NAME = 'Elevate Banking Program - Virtual Relationship Manager'
NEW_NAME = 'Axis Bank Virtual Relationship Manager Program - Virtual Relationship Manager'
NEW_DETAILS = 'CTC of minimum ₹3,35,874'
NEW_DURATION = '5-weeks (166 hours) online program'
OLD_DETAILS = 'CTC of upto Rs 2.4 LPA'
OLD_DURATION = '4-week program'


def forwards(apps, schema_editor):
    QuizProgram = apps.get_model('api', 'QuizProgram')
    QuizProgram.objects.filter(name=OLD_NAME).update(
        name=NEW_NAME,
        details=NEW_DETAILS,
        duration=NEW_DURATION,
    )


def backwards(apps, schema_editor):
    QuizProgram = apps.get_model('api', 'QuizProgram')
    QuizProgram.objects.filter(name=NEW_NAME).update(
        name=OLD_NAME,
        details=OLD_DETAILS,
        duration=OLD_DURATION,
    )


class Migration(migrations.Migration):

    dependencies = [
        ('api', '0035_update_piramal_rm_duration'),
    ]

    operations = [
        migrations.RunPython(forwards, backwards),
    ]
