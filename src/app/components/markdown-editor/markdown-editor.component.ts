import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MarkdownModule } from 'ngx-markdown';
import { LucideIconsModule } from '../../lucide-icons.module';

@Component({
  selector: 'app-markdown-editor',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    MarkdownModule, 
    LucideIconsModule
  ],
  template: `
    <div class="space-y-3 font-sans">
      <label *ngIf="label" class="block text-[10px] font-bold text-blue-600 uppercase tracking-wider">{{ label }}</label>
      <div class="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm ring-1 ring-slate-200/50">
        <div class="bg-slate-50/50 border-b border-slate-200 p-2 flex items-center justify-between no-print">
          <div class="flex p-1 bg-white rounded-xl shadow-inner border border-slate-200">
            <button 
              (click)="mode.set('edit')"
              [class.bg-blue-600]="mode() === 'edit'"
              [class.text-white]="mode() === 'edit'"
              [class.text-slate-500]="mode() !== 'edit'"
              class="flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-200"
            >
              <lucide-icon name="edit-2" [size]="14"></lucide-icon>
              Edit
            </button>
            <button 
              (click)="mode.set('preview')"
              [class.bg-blue-600]="mode() === 'preview'"
              [class.text-white]="mode() === 'preview'"
              [class.text-slate-500]="mode() !== 'preview'"
              class="flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-200"
            >
              <lucide-icon name="eye" [size]="14"></lucide-icon>
              Preview
            </button>
          </div>
          <span class="text-[10px] uppercase tracking-widest text-slate-400 font-bold px-3">
            Markdown Mode | Paste Images Supported
          </span>
        </div>

        <div *ngIf="mode() === 'edit'; else previewTpl">
          <textarea
            [ngModel]="value"
            (ngModelChange)="onValueChange($event)"
            (paste)="handlePaste($event)"
            class="w-full min-h-[300px] p-6 text-sm font-mono text-slate-700 leading-relaxed focus:outline-none resize-y bg-slate-50/30"
            [placeholder]="'Start typing ' + (label || 'content') + '... (Tip: Paste images directly!)'"
          ></textarea>
        </div>
        <ng-template #previewTpl>
          <div class="p-8 min-h-[300px] bg-white">
            <markdown [data]="value" class="prose prose-slate max-w-none"></markdown>
          </div>
        </ng-template>
      </div>
    </div>
  `
})
export class MarkdownEditorComponent {
  @Input() value: string = '';
  @Input() label?: string;
  @Output() valueChange = new EventEmitter<string>();

  mode = signal<'edit' | 'preview'>('edit');

  onValueChange(newValue: string) {
    this.valueChange.emit(newValue);
  }

  handlePaste(e: ClipboardEvent) {
    const items = e.clipboardData?.items;
    if (!items) return;

    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf('image') !== -1) {
        const file = items[i].getAsFile();
        if (!file) continue;

        const reader = new FileReader();
        reader.onload = (event) => {
          const base64 = event.target?.result as string;
          const imageTag = `\n\n![Pasted Image](${base64})\n\n`;
          this.valueChange.emit(this.value + imageTag);
          this.mode.set('edit');
        };
        reader.readAsDataURL(file);
        e.preventDefault();
      }
    }
  }
}
