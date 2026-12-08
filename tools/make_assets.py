import base64, segno, sys, os
root = sys.argv[1]
URL = "https://shemajosue.github.io/personal_website/"   # the site itself (used in the vCard)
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
qr.save(f"{root}/assets/qr/qr-site.svg", scale=10, border=2, dark="#000000")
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
 "EMAIL;TYPE=INTERNET,PREF:shemajosue250@gmail.com",
 "URL:"+URL,
 "URL;TYPE=LinkedIn:https://www.linkedin.com/in/shema-josue-4713633a1",
 "X-SOCIALPROFILE;TYPE=linkedin:https://www.linkedin.com/in/shema-josue-4713633a1",
 "ADR;TYPE=WORK:;;;Kigali;;;Rwanda",
 "NOTE:RYWP Fellow. Met at the IAHR Congress\\, Kigali.",
 "PHOTO;ENCODING=b;TYPE=JPEG:"+photo,
 "END:VCARD"]
open(f"{root}/assets/shema-josue.vcf","w",newline="").write("\r\n".join(fold(l) for l in lines)+"\r\n")
open(f"{root}/assets/img/favicon.svg","w").write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#fff"/><path d="M40 36h-9a5 5 0 0 0 0 10h6a5 5 0 0 1 0 10h-9" fill="none" stroke="#000" stroke-width="5"/><path d="M66 36v18a6 6 0 0 1-12 0" fill="none" stroke="#000" stroke-width="5"/><path d="M60 62c2 3 3.4 4.6 3.4 6.2a3.4 3.4 0 0 1-6.8 0c0-1.6 1.4-3.2 3.4-6.2z"/></svg>')
print("ok", qr.version, qr.error)
