import base64, segno, sys, os
root = sys.argv[1]
URL = "https://shemajosue.github.io/personal_website/"
# QR codes (high error correction so it survives projector glare)
qr = segno.make(URL, error='h')
qr.save(f"{root}/assets/qr/qr-site.svg", scale=10, border=2, dark="#04121f")
qr.save(f"{root}/assets/qr/qr-for-slides.png", scale=40, border=4, dark="#04121f")
qr.save(f"{root}/assets/qr/qr-for-slides-white.png", scale=40, border=4, dark="#ffffff", light="#04121f")
# vCard with embedded photo
photo = base64.b64encode(open(f"{root}/assets/img/avatar.jpg","rb").read()).decode()
def fold(line):
    out=[line[:75]]; line=line[75:]
    while line: out.append(" "+line[:74]); line=line[74:]
    return "\r\n".join(out)
lines = [
 "BEGIN:VCARD","VERSION:3.0",
 "N:Josue;Shema;;;","FN:SHEMA Josue",
 "TITLE:Water Resources & Environmental Engineering Student",
 "ORG:University of Rwanda",
 "EMAIL;TYPE=INTERNET,PREF:shemajosue250@gmail.com",
 "URL:"+URL,
 "URL;TYPE=LinkedIn:https://www.linkedin.com/in/shema-josue-4713633a1",
 "X-SOCIALPROFILE;TYPE=linkedin:https://www.linkedin.com/in/shema-josue-4713633a1",
 "ADR;TYPE=WORK:;;;Kigali;;;Rwanda",
 "NOTE:RYWP Fellow. Met at the IAHR Congress\\, Kigali.",
 "PHOTO;ENCODING=b;TYPE=JPEG:"+photo,
 "END:VCARD"]
open(f"{root}/assets/shema-josue.vcf","w",newline="").write("\r\n".join(fold(l) for l in lines)+"\r\n")
open(f"{root}/assets/img/favicon.svg","w").write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5ee7f0"/><stop offset="1" stop-color="#14b8c4"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="#04121f"/><path d="M32 9c9 12 16 20 16 29a16 16 0 0 1-32 0c0-9 7-17 16-29z" fill="url(#g)"/><text x="32" y="47" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="17" fill="#04121f">SJ</text></svg>')
print("ok", qr.version, qr.error)
