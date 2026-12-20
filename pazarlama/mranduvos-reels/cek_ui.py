import os,sys,importlib.util
os.environ['MRANDUVOS_PAYLASIM']='/home/claude/os-reels/pay'
os.environ['HOME']='/tmp/kh'; os.makedirs('/tmp/kh',exist_ok=True)
spec=importlib.util.spec_from_file_location('k','/home/claude/mranduvos/paketler/mranduvos-karsilama/usr/lib/mranduvos/karsilama.py')
k=importlib.util.module_from_spec(spec); spec.loader.exec_module(k)
from gi.repository import Gtk,Gdk,GLib
Gtk.Settings.get_default().set_property('gtk-icon-theme-name','Papirus-Dark')
w=k.Karsilama(); w.dil='tr'; w.set_default_size(1000,680); w.resize(1000,680); w.move(0,0)
w.show_all(); w.ana_sayfa()
sekmeler=[('basla',0),('uygulamalar',0),('uygulamalar',1),('oyun',0),('oyun',1),('oyun',2),('basla',1)]; i=[0]
def cek():
    if i[0]>=len(sekmeler): Gtk.main_quit(); return False
    s,kay=sekmeler[i[0]]; w.sayfalar.set_visible_child_name(s)
    sw=w.sayfalar.get_child_by_name(s); adj=sw.get_vadjustment(); adj.set_value(min(adj.get_upper()-adj.get_page_size(), kay*430))
    def snap():
        win=w.get_window(); W,H=win.get_width(),win.get_height()
        pb=Gdk.pixbuf_get_from_window(win,0,0,W,H); pb.savev(f'/home/claude/os-reels/ui/{s}{kay}.png','png',[],[])
        print(s,W,H); i[0]+=1; GLib.timeout_add(200,cek); return False
    GLib.timeout_add(900,snap); return False
GLib.timeout_add(1500,cek); Gtk.main()
