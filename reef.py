"""Run blender -b -t 8 -P reef.py from the project directory."""
import bpy as b, math, random, os
from mathutils import Vector
from math import sin,cos,pi
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES'
s.cycles.samples=5
s.cycles.max_bounces=2
s.cycles.use_denoising=False
s.render.film_transparent=True
s.render.resolution_x=2048
s.render.resolution_y=1024
s.render.resolution_percentage=100
s.render.image_settings.file_format='WEBP'
s.render.image_settings.color_mode='RGBA'
s.render.image_settings.quality=90
s.view_settings.view_transform='Standard'
s.world=b.data.worlds.new('Water')
s.world.color=(.09,.32,.53)
b.ops.object.camera_add(location=(0,-22,6))
cam=b.context.object
cam.rotation_euler=(math.radians(82),0,0)
cam.data.type='ORTHO'
cam.data.ortho_scale=20
s.camera=cam
b.ops.object.light_add(type='SUN',rotation=(.42,.6,-.22))
sun=b.context.object
sun.data.energy=4.1
sun.data.color=(.74,1,.94)
sun.data.angle=.12
mats={}
def mat(rgb):
 if rgb not in mats:
  m=b.data.materials.new(rgb)
  m.diffuse_color=tuple((v/255)**2.2 for v in bytes.fromhex(rgb))+(1,)
  mats[rgb]=m
 return rgb
R=random.uniform
pick=random.choice
def ring(x,y,z,r,n,offset=0):
 return [(x+r*cos(i*2*pi/n+offset),y+r*sin(i*2*pi/n+offset),z) for i in range(n)]
def stack(rows,color,smooth=False):
 vertices,faces=pool.setdefault((mat(color),smooth),([],[]))
 n=len(rows[0])
 for j,row in enumerate(rows):
  k=len(vertices);vertices.extend(row)
  if j:
   for i in range(n):
    a=k+i;d=k+(i+1)%n
    faces.append((a-n,d-n,d,a))
  else:faces.append(tuple(reversed(range(k,k+n))))
 faces.append(tuple(range(k,k+n)))
def stone(x,y,z,w,h):
 n=10;off=R(0,6);tilt=R(-.26,.26)
 shape=[R(.69,1.19) for i in range(n)]
 rows=[]
 for r,v in [(.83,-1),(1,-.26),(.92,.61),(.65,.95),(.18,1)]:
  rows.append([(x+w*(r*shape[i]*cos(a)+tilt*v),y+w*r*shape[i]*sin(a),z+h*(v+R(-.075,.075)+.11*cos(a))) for i in range(n) for a in [off+i*2*pi/n]])
 stack(rows,pick(['174763','184561','26546a','286272','274960']))
def branch(p,d,r,depth,col):
 end=p+d
 a=d.normalized();u=a.orthogonal().normalized();v=a.cross(u)
 def circle(t,r):return [p+t*d+r*(cos(i*pi/4)*u+sin(i*pi/4)*v) for i in range(8)]
 stack([circle(-.12,r),circle(.94,r*.8),circle(1.05,r*.54)],col,True)
 if depth:
  for sign in [-1,1]:
   q=(a*.62+Vector((sign*R(.22,.9),R(-.42,.42),R(.24,.67)))).normalized()
   branch(end,q*d.length*R(.59,.88),r*.72,depth-1,col)
 else:stack([circle(.96,r*.78),circle(1.14,r*.32)],'ffc681',True)
def garden(x,y,z,w):
 col=pick(['ff6542','ff8376','ff4766','ffad34','c660a4'])
 for j in range(4):
  branch(Vector((x,y,z)),Vector((R(-.29,.29),R(-.15,.15),R(.19,.4)))*w,w*.047,4,col)
def shelf(x,y,z,w):
 col=pick(['dd586c','fa773a','efb546','32b598','9955bf'])
 for j in range(8):
  X=x+R(-.46,.46)*w;Y=y+R(-.35,.35)*w;Z=z+j*.079*w
  r=R(.21,.52)*w;off=R(0,6)
  rows=[[(X+r*f*cos(a)*(1+.09*sin(6*a+off)),Y+r*f*sin(a),Z+r*(h+f*(.18*cos(a+off)+.06*sin(5*a)))) for a in [i*pi/16 for i in range(32)]] for f,h in [(.19,-.68),(.87,-.09),(1,.04),(.95,.08),(.12,-.13)]]
  stack(rows[:3],col,True);stack(rows[2:4],'ffca8a',True);stack(rows[3:],col,True)
def sponge(x,y,z,w):
 for i in range(9):
  X=x+R(-.4,.4)*w;Y=y+R(-.25,.25)*w;h=w*R(.28,.88);r=w*R(.069,.14)
  rows=[ring(X+(X-x)*t*.66,Y,Z,r*k,12) for t,k in [(0,.48),(.91,1.02),(1,.97),(.98,.67),(.5,.38)] for Z in [z+t*h]]
  stack(rows[:3],'8f54ba',True);stack(rows[2:4],'db8bce',True);stack(rows[3:],'52236f',True)
for layer in range(3):
 pool={}
 random.seed(82+layer)
 for i in range(3):
  x=-11.
  while x<11:
   w=R(.46,1.23)*(1+.18*layer)
   z=[1.07,-.38,-1.46][layer]+(.42+.3*layer)*sin(x*1.05+layer*4)+.29*cos(2.51*x)+R(-.3,.3)-i*.62
   if layer==0:z+=1.8*abs(sin(.47*x))**8-.52
   y=2-i*1.44
   stone(x,y,z-1.85,w,1.9)
   if i<2:
    for j in range(2):
     X=x+R(-.47,.47)*w;Y=y-.42*w
     stone(X,Y,z-.28,.57*w,.43)
     pick([garden,shelf,sponge,garden])(X,Y,z-.11,R(.45,1.04)*w)
   x+=w*1.15
 objects=[]
 for (color,smooth),(verts,faces) in pool.items():
  mesh=b.data.meshes.new(color);mesh.from_pydata(verts,[],faces);mesh.update()
  mesh.materials.append(mats[color]);obj=b.data.objects.new(color,mesh)
  s.collection.objects.link(obj);objects.append(obj)
  if smooth:mesh.polygons.foreach_set('use_smooth',[True]*len(faces))
 s.render.filepath=os.path.abspath('dist/reef%d.webp'%layer)
 b.ops.render.render(write_still=True)
 for obj in objects:b.data.objects.remove(obj,do_unlink=True)
