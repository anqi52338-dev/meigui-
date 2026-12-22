"""Make a small, signed web refresh without rebuilding or replacing the APK."""
from pathlib import Path
import argparse, hashlib, re, subprocess, zipfile

src = Path(__file__).resolve().parent
dist = src.parent / 'dist'
parser = argparse.ArgumentParser()
parser.add_argument('--tools-root', type=Path, required=True)
parser.add_argument('--signing-root', type=Path, required=True)
args = parser.parse_args()
java = next((args.tools_root / 'java17').glob('*/bin/java.exe'))
out = src / 'build' / 'web-release'
out.mkdir(parents=True, exist_ok=True)
page = (dist / 'index.html').read_text(encoding='utf-8')
files = set(re.findall(r'(?:src|href)="([^"?]+)', page)) | {'index.html','app-icon27-512.png'}
with zipfile.ZipFile(dist / 'live40.zip','w') as z:
    for name in sorted(files):
        if not re.fullmatch(r'[a-zA-Z0-9_-]+\.(js|html|css|webmanifest|png)',name):
            raise ValueError(name)
        data = (dist / name).read_bytes()
        if name=='index.html':
            data = data.replace(b'</body>',b'<script src="native30.js"></script></body>')
        if name=='upgrade22.js':
            # Mirror the APK adapter. Never confirm an export before the Android write finishes.
            call="download('玫瑰小手机-完整搬家-".encode('utf-8')
            assert data.count(call)==1
            if b'await '+call not in data:
                data=data.replace(call,b'await '+call)
        if not name.endswith('.png'):
            data = data.replace(b'\r\n',b'\n')
        z.writestr(zipfile.ZipInfo(name),data,compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
bundle = (dist / 'live40.zip').read_bytes()
if len(bundle)>4194304:
    raise ValueError('Web package exceeds the shell limit')
header = dist / 'live40.txt'
revision = 1
if header.exists():
    number, digest, _ = header.read_text('ascii').splitlines()
    revision = int(number) + int(digest != hashlib.sha256(bundle).hexdigest())
subprocess.run([java.with_name('javac.exe'), '--release','8','-encoding','UTF-8','-d',out,
                src/'WebEdition.java',src/'SignWeb.java'],check=True)
subprocess.run([java,'-cp',out,'cn.rosepalais.phone.SignWeb',args.signing_root,dist,str(revision)],check=True)

