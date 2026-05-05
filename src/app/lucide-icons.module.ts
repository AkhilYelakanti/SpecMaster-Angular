import { NgModule } from '@angular/core';
import { LucideAngularModule, FileText, Users, Info, Target, ClipboardList, Layout, Settings, CheckCircle2, ShieldCheck, Plus, Trash2, Printer, Download, Eye, Edit2 } from 'lucide-angular';

@NgModule({
  imports: [
    LucideAngularModule.pick({ 
      FileText, Users, Info, Target, ClipboardList, Layout, Settings, 
      CheckCircle2, ShieldCheck, Plus, Trash2, Printer, Download, Eye, Edit2 
    })
  ],
  exports: [LucideAngularModule]
})
export class LucideIconsModule {}
