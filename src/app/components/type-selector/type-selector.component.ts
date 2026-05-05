import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SpecType } from '../../models/spec.model';
import { LucideIconsModule } from '../../lucide-icons.module';

@Component({
  selector: 'app-type-selector',
  standalone: true,
  imports: [
    CommonModule, 
    LucideIconsModule
  ],
  template: `
    <div class="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-6">
      <div class="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div class="p-12 text-center space-y-6">
          <div class="mx-auto w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center shadow-inner">
            <lucide-icon name="file-text" [size]="32"></lucide-icon>
          </div>
          <div class="space-y-2">
            <h1 class="text-3xl font-black tracking-tight text-slate-900">Choose Project Type</h1>
            <p class="text-slate-500 font-medium">Select the best template for your technical documentation</p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
            <button 
              (click)="select.emit('new')"
              class="group flex flex-col items-center p-8 bg-slate-50 hover:bg-blue-600 rounded-3xl transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl text-left"
            >
              <div class="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500 text-blue-600 group-hover:text-white transition-colors shadow-sm">
                <lucide-icon name="plus" [size]="24"></lucide-icon>
              </div>
              <h3 class="text-xl font-bold mb-2 group-hover:text-white transition-colors">New Project</h3>
              <p class="text-sm text-slate-500 group-hover:text-blue-100 transition-colors text-center">Complete specification for a brand new system or standalone asset.</p>
            </button>
            
            <button 
              (click)="select.emit('enhancement')"
              class="group flex flex-col items-center p-8 bg-slate-50 hover:bg-orange-600 rounded-3xl transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl text-left"
            >
              <div class="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-500 text-orange-600 group-hover:text-white transition-colors shadow-sm">
                <lucide-icon name="settings" [size]="24"></lucide-icon>
              </div>
              <h3 class="text-xl font-bold mb-2 group-hover:text-white transition-colors">Fix / Enhancement</h3>
              <p class="text-sm text-slate-500 group-hover:text-orange-100 transition-colors text-center">Focus on modifications, existing system fixes, or functional upgrades.</p>
            </button>
          </div>
          
          <div class="pt-6">
            <button (click)="skip.emit()" class="text-xs font-bold text-slate-400 hover:text-slate-600 uppercase tracking-widest">
              Skip for now
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class TypeSelectorComponent {
  @Output() select = new EventEmitter<SpecType>();
  @Output() skip = new EventEmitter<void>();
}
