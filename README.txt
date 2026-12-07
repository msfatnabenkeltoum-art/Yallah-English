Yallah English v2: كيفاش تخرجيه لـ iPhone وAndroid
====================================================

الطريقة 1: PWA (iPhone + Android، بلا متجر، مجاني)
----------------------------------------------
1. دخلي لـ https://app.netlify.com/drop
2. جري الدوسي "www" وطلقيه فالصفحة. Netlify كيعطيك رابط https.
3. صيفطي الرابط لخوك:
   - iPhone (Safari): زر المشاركة ⬆️ > "Add to Home Screen"
   - Android (Chrome): ⋮ > "Install app" / "Add to Home screen"
ملاحظة: فالـ PWA، التذكير اليومي كيتزاد للكالاندريي ديال التيليفون (زر 📅 فالإعدادات).
والميكرو كيخدم فـ Chrome ديال Android، وفـ Safari ديال iPhone كيتبدل حسب النسخة ديال iOS.

الطريقة 2: Capacitor (APK لـ Android + تطبيق iOS)
---------------------------------------------
خاصك Node.js 18+ (ولا جديد).
  npm run setup
  npm run add:android        ← كيصاوب الدوسي android ويزيد الأذونات والأيقونات
  npm run android            ← كيحل Android Studio
  فـ Android Studio: Build > Build APK(s)
  الـ APK: android/app/build/outputs/apk/debug/app-debug.apk

iOS (خاصك Mac + Xcode، وحساب Apple Developer ب 99$ فالعام باش تحطيه فالـ App Store):
  npm run add:ios
  npm run ios                ← كيحل Xcode > ختاري الفريق ديالك > Run

إلا npm عطاك مشكل ديال peer dependencies:  npm run setup -- --legacy-peer-deps

فالتطبيق ديال Capacitor كيخدمو:
  - التذكير اليومي كإشعار حقيقي (LocalNotifications)
  - الصوت بالإنجليزية والعربية (TextToSpeech)
  - الميكرو والتصحيح ديال النطق (SpeechRecognition)
  - زر الرجوع ديال Android

ملي تبدلي شي حاجة فـ www/index.html:  npm run sync

الفويسات ديال الشرح
-------------------
شوفي www/audio/README.txt: سجلي الشرح بصوتك (mp3) وسميه بحال greet_da.mp3
وحطيه فـ www/audio. إلا الملف ما كاينش، التطبيق كيقرا الشرح بصوت التيليفون.
الصوت العربي خاصو يكون محمّل فالتيليفون:
  Android: Settings > Text-to-speech > Google > Install voice data > Arabic
  iPhone:  Settings > Accessibility > Spoken Content > Voices > Arabic

زيدي كلمات ولا دروس
--------------------
فـ www/index.html، الجدول RAW_LEVELS. كل كلمة كتكتب هكا:
  'English|الدارجة|الفصحى|النطق|emoji'
المستويات B1 حتى C2 موجودين فارغين، غير زيدي ليهم الدروس.
