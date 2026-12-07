// Adds the microphone / speech / notification permissions the app needs.
// Safe to run many times: it only adds what is missing.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');

const man = path.join(root, 'android/app/src/main/AndroidManifest.xml');
if (fs.existsSync(man)) {
  let x = fs.readFileSync(man, 'utf8');
  const perms = ['android.permission.RECORD_AUDIO', 'android.permission.POST_NOTIFICATIONS', 'android.permission.SCHEDULE_EXACT_ALARM'];
  for (const p of perms) {
    if (!x.includes(p)) x = x.replace(/<application/, `<uses-permission android:name="${p}" />\n    <application`);
  }
  if (!x.includes('android.speech.RecognitionService')) {
    x = x.replace(/<application/, `<queries>\n        <intent><action android:name="android.speech.RecognitionService" /></intent>\n        <intent><action android:name="android.intent.action.TTS_SERVICE" /></intent>\n    </queries>\n    <application`);
  }
  fs.writeFileSync(man, x);
  console.log('✓ Android permissions added');
}

const plist = path.join(root, 'ios/App/App/Info.plist');
if (fs.existsSync(plist)) {
  let x = fs.readFileSync(plist, 'utf8');
  const keys = {
    NSMicrophoneUsageDescription: 'Yallah English uses the microphone so you can practise speaking English.',
    NSSpeechRecognitionUsageDescription: 'Yallah English checks your pronunciation with speech recognition.'
  };
  for (const [k, v] of Object.entries(keys)) {
    if (!x.includes(k)) x = x.replace(/<\/dict>\s*<\/plist>\s*$/, `\t<key>${k}</key>\n\t<string>${v}</string>\n</dict>\n</plist>\n`);
  }
  fs.writeFileSync(plist, x);
  console.log('✓ iOS permissions added');
}
