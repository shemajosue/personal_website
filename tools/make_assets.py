import base64, segno, sys, os
root = sys.argv[1]
URL = "https://personal-website-72a.pages.dev/"   # the site itself (used in the vCard)
QR_URL = "https://shorturl.at/bMrZN"                    # what the QR codes open (short link to URL)
# QR codes (high error correction so it survives projector glare)
# Second QR code: the Cloudflare Pages address of the site
CF_URL = "https://personal-website-72a.pages.dev/"
cf = segno.make(CF_URL, error='h')
cf.save(f"{root}/assets/qr/qr-pages-dev.png", scale=40, border=4, dark="#000000")
cf.save(f"{root}/assets/qr/qr-pages-dev-white.png", scale=40, border=4, dark="#ffffff", light="#000000")
cf.save(f"{root}/assets/qr/qr-pages-dev-white-transparent.png", scale=40, border=4, dark="#ffffff", light=None)
cf.save(f"{root}/assets/qr/qr-pages-dev.svg", scale=10, border=4, dark="#000000")
qr = segno.make(QR_URL, error='h')
qr.save(f"{root}/assets/qr/qr-for-slides.png", scale=40, border=4, dark="#000000")
qr.save(f"{root}/assets/qr/qr-for-slides-white.png", scale=40, border=4, dark="#ffffff", light="#000000")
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
 "TEL;TYPE=CELL,VOICE:+250 798 252 275",
 "EMAIL;TYPE=INTERNET,PREF:shemajosue250@gmail.com",
 "URL:"+URL,
 "URL;TYPE=LinkedIn:https://www.linkedin.com/in/shema-josue-4713633a1",
 "X-SOCIALPROFILE;TYPE=linkedin:https://www.linkedin.com/in/shema-josue-4713633a1",
 "ADR;TYPE=WORK:;;;Kigali;;;Rwanda",
 "NOTE:RYWP Fellow. Met at the IAHR Congress\\, Kigali.",
 "PHOTO;ENCODING=b;TYPE=JPEG:"+photo,
 "END:VCARD"]
open(f"{root}/assets/shema-josue.vcf","w",newline="").write("\r\n".join(fold(l) for l in lines)+"\r\n")
open(f"{root}/assets/img/favicon.svg","w").write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#000"/><path d="M32 10c8 11 14 18.5 14 26a14 14 0 0 1-28 0c0-7.5 6-15 14-26z" fill="#fff"/></svg>')
print("ok", qr.version, qr.error)
