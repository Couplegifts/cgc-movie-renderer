"""The hoodie version of the editor: same code, other pictures, print position and words (hoodie is masculine in Hebrew)."""
import re
K='קפוצ׳ון'
W=[('חזרה לחולצה המוכנה','חזרה לK המוכן'),('✓ החולצה הראשונה בעגלה. עכשיו מעצבים את השנייה','✓ הK הראשון בעגלה. עכשיו מעצבים את השני'),('החולצה הזאת תיכנס לעגלה','הK הזה ייכנס לעגלה'),('השנייה ב־','השני ב־'),('חולצה השנייה ב־','K השני ב־'),('החולצה השני ב־','הK השני ב־'),
('ככה החולצה שלכם תיראה','ככה הK שלכם ייראה'),('החולצה שלכם מוכנה','הK שלכם מוכן'),('החולצה המוכנה','הK המוכן'),('חולצה שנייה ב־','K שני ב־'),('עם תמונות וכיתוב משלה','עם תמונות וכיתוב משלו'),('רוצים גם חולצה לבן או לבת הזוג?','רוצים גם K לבן או לבת הזוג?'),('חולצת זוג','K זוגי'),('שתיים ב־','שניים ב־'),('לעצב עוד חולצה','לעצב עוד K'),('החולצה','הK'),('חולצה','K')]
def words(s):
    for a,b in W: s=s.replace(a,b.replace('K',K))
    assert 'חולצ' not in s, re.findall('.{30}חולצ.{30}',s)
    return s
L,T,PW=.2779,.2349,.445
def css(s):
    def r(a,b):
        nonlocal s
        assert a in s,a; s=s.replace(a,b)
    r('left:24.7%;top:12%;width:48%!important','left:27.79%;top:23.49%;width:44.5%!important')
    r('.sx-model{position:absolute;left:0;top:0;width:1000px','.sx-model{position:absolute;left:0;top:0;width:1200px'); r('.sx-model img{position:absolute;left:0;top:0;width:1000px!important','.sx-model img{position:absolute;left:0;top:0;width:1200px!important')
    ph=PW*660*4252/3189/710; x0,y0,w,h=L+PW*.04,T+ph*292/1333.3,PW*.92/3,ph*716/1333.3/2
    s=re.sub(r'\.sx-shirt i:nth-of-type\((\d)\)\{clip-path:inset\([^)]*\)',lambda m:(lambda n:f'.sx-shirt i:nth-of-type({n+1}){{clip-path:inset({(y0+n//3*h)*100:.2f}% {(1-x0-(n%3+1)*w)*100:.2f}% {(1-y0-(n//3+1)*h)*100:.2f}% {(x0+n%3*w)*100:.2f}%)')(int(m[1])-1),s)
    return s
def geo(s):
    for a,b in [('SH = { l: .247, t: .12, w: .48 }, CR = { x: .17, y: .06, w: .66, h: .70 }',f'SH = {{ l: {L}, t: {T}, w: {PW} }}, CR = {{ x: .13, y: .12, w: .74, h: .74 }}'),('(h - 710 * s) / 2 : -6; }','(h - 710 * s) / 2 : -s * 78; }'),('h / 2 - 828 * ms','h / 2 - 760 * ms'),('W / 2 - 497 * ms','W / 2 - 611 * ms'),('Math.max(W / 1000, h / 1333','Math.max(W / 1200, h / 1333'),('W - 1000 * ms','W - 1200 * ms'),('w = m ? 1000 : 660','w = m ? 1200 : 660'),('V.x = (W - w * V.s) / 2;','V.x = m ? W / 2 - 611 * V.s : (W - w * V.s) / 2;'),('H / 2 - 780 * V.s','H / 2 - 765 * V.s')]:
        assert a in s,a; s=s.replace(a,b)
    return s
def keys(s):
    assert s.count('"draft"')>=3; return s.replace('"draft"','"draft-hood"')
def base(s):
    assert '"cgse-v1"' in s; return s.replace('"cgse-v1"','"cgse-hood-v1"')
