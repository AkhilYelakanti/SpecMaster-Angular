import { Component, computed, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SpecService } from './services/spec.service';
import { MarkdownEditorComponent } from './components/markdown-editor/markdown-editor.component';
import { DocumentPreviewComponent } from './components/document-preview/document-preview.component';
import { TypeSelectorComponent } from './components/type-selector/type-selector.component';
import { LucideIconsModule } from './lucide-icons.module';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    LucideIconsModule,
    MarkdownEditorComponent,
    DocumentPreviewComponent,
    TypeSelectorComponent
  ],
  template: `
    <div class="flex flex-col h-screen bg-slate-50 overflow-hidden font-sans text-slate-900">
      <!-- Type Selector Overlay -->
      <app-type-selector 
        *ngIf="showTypeSelector()" 
        (select)="onTypeSelect($event)"
        (skip)="showTypeSelector.set(false)"
      ></app-type-selector>

      <!-- Navigation Header -->
      <nav class="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 shadow-sm z-10 no-print">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200 rotate-3 transition-transform hover:rotate-0 cursor-pointer">
            <lucide-icon name="file-text" [size]="20"></lucide-icon>
          </div>
          <div>
            <h1 class="text-lg font-black tracking-tighter text-slate-800 leading-none">SPECMASTER <span class="text-blue-600">PRO</span></h1>
            <p class="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Enterprise Spec Builder</p>
          </div>
        </div>

        <div class="flex items-center gap-3">
           <div class="flex p-1 bg-slate-100 rounded-xl mr-4 border border-slate-200">
            <button 
              (click)="viewMode.set('edit')"
              [class.bg-white]="viewMode() === 'edit'"
              [class.shadow-sm]="viewMode() === 'edit'"
              [class.text-blue-600]="viewMode() === 'edit'"
              [class.text-slate-500]="viewMode() !== 'edit'"
              class="flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-bold transition-all"
            >
              <lucide-icon name="edit-2" [size]="16"></lucide-icon>
              Draft
            </button>
            <button 
              (click)="viewMode.set('preview')"
              [class.bg-white]="viewMode() === 'preview'"
              [class.shadow-sm]="viewMode() === 'preview'"
              [class.text-blue-600]="viewMode() === 'preview'"
              [class.text-slate-500]="viewMode() !== 'preview'"
              class="flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-bold transition-all"
            >
              <lucide-icon name="eye" [size]="16"></lucide-icon>
              Final Preview
            </button>
          </div>

          <button (click)="print()" class="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200">
            <lucide-icon name="printer" [size]="16"></lucide-icon>
            Export PDF
          </button>
        </div>
      </nav>

      <main class="flex flex-1 overflow-hidden">
        <!-- Sidebar Navigation -->
        <aside class="w-72 bg-white border-r border-slate-200 overflow-y-auto no-print" *ngIf="viewMode() === 'edit'">
          <div class="p-6 space-y-1">
            <button 
              *ngFor="let item of sidebarItems()"
              (click)="activeSection.set(item.id)"
              [class.bg-blue-50]="activeSection() === item.id"
              [class.text-blue-600]="activeSection() === item.id"
              [class.text-slate-500]="activeSection() !== item.id"
              class="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative"
            >
              <div class="transition-transform group-hover:scale-110">
                <lucide-icon [name]="item.icon" [size]="18"></lucide-icon>
              </div>
              <span class="text-sm font-bold tracking-tight">{{ item.label }}</span>
              <div *ngIf="activeSection() === item.id" class="absolute right-2 w-1.5 h-1.5 rounded-full bg-blue-600"></div>
            </button>
          </div>
        </aside>

        <!-- Editor/Preview Content -->
        <section class="flex-1 overflow-y-auto relative bg-slate-50">
          <div [class.p-8]="viewMode() === 'edit'" [class.py-12]="viewMode() === 'preview'" class="max-w-5xl mx-auto pb-24">
            
            <div *ngIf="viewMode() === 'edit'; else previewTpl" class="space-y-12">
              <header class="space-y-2">
                <p class="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">{{ currentSectionLabel() }}</p>
                <h2 class="text-4xl font-black tracking-tighter text-slate-900">Refine Your Specification</h2>
              </header>

              <!-- Dynamic Forms Based on Section -->
              <div [ngSwitch]="activeSection()">
                <!-- Cover Page -->
                <div *ngSwitchCase="'cover'" class="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
                  <div class="grid grid-cols-2 gap-8 font-sans">
                    <div class="space-y-1.5">
                      <label class="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Project Title</label>
                      <input [ngModel]="spec().projectTitle" (ngModelChange)="svc.updateField('projectTitle', $event)" 
                        class="w-full p-4 bg-white border border-slate-200 rounded-2xl text-lg font-black focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none" placeholder="e.g. CORE BANKING UPGRADE" />
                    </div>
                    <div class="space-y-1.5">
                      <label class="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Subtitle / Purpose</label>
                      <input [ngModel]="spec().documentSubtitle" (ngModelChange)="svc.updateField('documentSubtitle', $event)" 
                        class="w-full p-4 bg-white border border-slate-200 rounded-2xl text-lg font-bold text-slate-500 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none" placeholder="Technical Spec v1.0" />
                    </div>
                  </div>
                  <div class="grid grid-cols-2 gap-8">
                    <div class="space-y-1.5">
                      <label class="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Organization Name</label>
                      <input [ngModel]="spec().companyName" (ngModelChange)="svc.updateField('companyName', $event)" 
                        class="w-full p-4 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 transition-all outline-none" placeholder="Confidential Corp" />
                    </div>
                    <div class="space-y-1.5">
                      <label class="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Version Number</label>
                      <input [ngModel]="spec().version" (ngModelChange)="svc.updateField('version', $event)" 
                        class="w-full p-4 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 transition-all outline-none" placeholder="1.0" />
                    </div>
                  </div>
                </div>

                <!-- Control & Approvals -->
                <div *ngSwitchCase="'control'" class="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
                  <div class="flex items-center justify-between">
                    <h3 class="text-xl font-black tracking-tight">Review & Approval Committee</h3>
                    <button (click)="svc.addListItem('approvals')" class="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-100">
                      <lucide-icon name="plus" [size]="16"></lucide-icon> Add Stakeholder
                    </button>
                  </div>
                  <div class="grid grid-cols-1 gap-4">
                    <div *ngFor="let item of spec().approvals" class="flex items-center gap-4 p-4 bg-white border border-slate-200 rounded-2xl shadow-sm">
                      <div class="flex-1 grid grid-cols-2 gap-4">
                        <input [ngModel]="item.name" (ngModelChange)="svc.updateListItem('approvals', item.id, 'name', $event)" placeholder="Full Name" class="p-2 border-none bg-slate-50 rounded-lg text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none" />
                        <input [ngModel]="item.role" (ngModelChange)="svc.updateListItem('approvals', item.id, 'role', $event)" placeholder="Designation/Role" class="p-2 border-none bg-slate-50 rounded-lg text-sm text-slate-500 focus:ring-2 focus:ring-blue-500 outline-none" />
                      </div>
                      <button (click)="svc.removeListItem('approvals', item.id)" class="text-red-400 hover:text-red-600 transition-colors">
                        <lucide-icon name="trash-2" [size]="18"></lucide-icon>
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Intro / Business Need -->
                <div *ngSwitchCase="'intro'" class="space-y-8">
                  <app-markdown-editor [value]="spec().introduction" (valueChange)="svc.updateField('introduction', $event)" label="Project Introduction (Context)"></app-markdown-editor>
                </div>

                <div *ngSwitchCase="'business'" class="space-y-8">
                  <app-markdown-editor [value]="spec().businessNeed" (valueChange)="svc.updateField('businessNeed', $event)" label="High-Level Business Requirement"></app-markdown-editor>
                </div>

                <div *ngSwitchCase="'situation'" class="space-y-8">
                  <app-markdown-editor [value]="spec().currentSituation" (valueChange)="svc.updateField('currentSituation', $event)" label="Existing System State (Pain Points)"></app-markdown-editor>
                  <app-markdown-editor [value]="spec().proposedChanges" (valueChange)="svc.updateField('proposedChanges', $event)" label="Target State (Fix / Enhancement)"></app-markdown-editor>
                </div>

                <!-- Database Master -->
                <div *ngSwitchCase="'db_master'" class="space-y-12">
                   <div class="flex items-center justify-between">
                    <h3 class="text-xl font-black tracking-tight">Database Objects (DDL/DML)</h3>
                    <button (click)="svc.addListItem('dbChanges')" class="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-100">
                      <lucide-icon name="plus" [size]="16"></lucide-icon> Add DB Record
                    </button>
                  </div>
                  <div class="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
                    <table class="w-full text-sm">
                      <thead class="bg-slate-50 border-b border-slate-200">
                        <tr>
                          <th class="p-4 text-left font-black text-slate-500 uppercase tracking-widest text-[10px]">Type</th>
                          <th class="p-4 text-left font-black text-slate-500 uppercase tracking-widest text-[10px]">Target Object</th>
                          <th class="p-4 text-left font-black text-slate-500 uppercase tracking-widest text-[10px]">Change Description</th>
                          <th class="p-4"></th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100">
                        <tr *ngFor="let item of spec().dbChanges">
                          <td class="p-2">
                             <select [ngModel]="item.type" (ngModelChange)="svc.updateListItem('dbChanges', item.id, 'type', $event)" class="w-full bg-transparent border-none focus:ring-0 font-black text-blue-600">
                               <option value="DDL">DDL</option>
                               <option value="DML">DML</option>
                               <option value="Index">Index</option>
                               <option value="Sequence">Sequence</option>
                             </select>
                          </td>
                          <td class="p-2">
                            <input [ngModel]="item.tableName" (ngModelChange)="svc.updateListItem('dbChanges', item.id, 'tableName', $event)" placeholder="Table Name..." class="w-full p-2 border-none bg-transparent focus:ring-0" />
                          </td>
                          <td class="p-2">
                            <input [ngModel]="item.action" (ngModelChange)="svc.updateListItem('dbChanges', item.id, 'action', $event)" placeholder="New column / update statement..." class="w-full p-2 border-none bg-transparent focus:ring-0" />
                          </td>
                          <td class="p-4 text-red-400 hover:text-red-600 cursor-pointer" (click)="svc.removeListItem('dbChanges', item.id)">
                            <lucide-icon name="trash-2" [size]="16"></lucide-icon>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div class="space-y-4">
                    <label class="text-sm font-bold text-slate-600 uppercase tracking-widest">Compete Table Scripts</label>
                    <div class="bg-slate-900 rounded-3xl p-6 shadow-2xl">
                       <textarea 
                        [ngModel]="spec().dbScripts" (ngModelChange)="svc.updateField('dbScripts', $event)" 
                        class="w-full min-h-[300px] bg-transparent text-blue-300 font-mono text-sm border-none focus:ring-0 resize-y" 
                        placeholder="-- Paste DDL scripts here..."></textarea>
                    </div>
                  </div>

                  <div class="space-y-4">
                    <label class="text-sm font-bold text-slate-600 uppercase tracking-widest">Logic / Package changes</label>
                    <div class="bg-slate-900 rounded-3xl p-6 shadow-2xl">
                       <textarea 
                        [ngModel]="spec().dbPackageChanges" (ngModelChange)="svc.updateField('dbPackageChanges', $event)" 
                        class="w-full min-h-[300px] bg-transparent text-emerald-400 font-mono text-sm border-none focus:ring-0 resize-y" 
                        placeholder="-- Paste stored procedure or package body changes..."></textarea>
                    </div>
                  </div>
                </div>

                <!-- Test Cases -->
                <div *ngSwitchCase="'test'" class="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
                  <div class="flex items-center justify-between">
                    <h3 class="text-xl font-black tracking-tight">Test Scenario Specification</h3>
                    <button (click)="svc.addListItem('testCasesList')" class="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold">
                      <lucide-icon name="plus" [size]="16"></lucide-icon> Add Test Scenario
                    </button>
                  </div>
                  <div class="space-y-4">
                    <div *ngFor="let item of spec().testCasesList" class="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm space-y-4 relative group">
                      <button (click)="svc.removeListItem('testCasesList', item.id)" class="absolute top-6 right-6 text-slate-300 hover:text-red-500 transition-colors">
                        <lucide-icon name="trash-2" [size]="18"></lucide-icon>
                      </button>
                      <div class="grid grid-cols-2 gap-6">
                        <div class="space-y-1">
                          <label class="text-[10px] font-bold text-slate-400 uppercase">Test Stage</label>
                          <select [ngModel]="item.stage" (ngModelChange)="svc.updateListItem('testCasesList', item.id, 'stage', $event)" class="w-full p-3 bg-slate-50 border-none rounded-2xl text-sm font-black text-blue-600">
                            <option value="Functional">Functional</option>
                            <option value="Integration">Integration (SIT)</option>
                            <option value="Regression">Regression</option>
                          </select>
                        </div>
                        <div class="space-y-1">
                          <label class="text-[10px] font-bold text-slate-400 uppercase">Test Reference / Data</label>
                          <input [ngModel]="item.testData" (ngModelChange)="svc.updateListItem('testCasesList', item.id, 'testData', $event)" class="w-full p-3 bg-slate-50 border-none rounded-2xl text-sm" placeholder="Scenario ID or simple data..." />
                        </div>
                      </div>
                      <div class="space-y-1">
                        <label class="text-[10px] font-bold text-slate-400 uppercase">Execution Scenario</label>
                        <textarea [ngModel]="item.scenario" (ngModelChange)="svc.updateListItem('testCasesList', item.id, 'scenario', $event)" class="w-full p-3 bg-slate-50 border-none rounded-2xl text-sm min-h-[80px]" placeholder="Detailed test steps..."></textarea>
                      </div>
                      <div class="space-y-1">
                        <label class="text-[10px] font-bold text-slate-400 uppercase">Success Criteria</label>
                        <textarea [ngModel]="item.expectedResult" (ngModelChange)="svc.updateListItem('testCasesList', item.id, 'expectedResult', $event)" class="w-full p-3 bg-slate-50 border-none rounded-2xl text-sm min-h-[80px]" placeholder="What is the expected outcome?"></textarea>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Addendum -->
                <div *ngSwitchCase="'addendum'" class="space-y-8">
                   <app-markdown-editor [value]="spec().addendum" (valueChange)="svc.updateField('addendum', $event)" label="Final Addendum (Notes)"></app-markdown-editor>
                </div>

                <!-- Fallback to Generic Markdown Editor for other sections -->
                <div *ngSwitchDefault>
                   <app-markdown-editor 
                    [value]="getMarkdownValue(activeSection())" 
                    (valueChange)="svc.updateField(activeSection(), $event)" 
                    [label]="currentSectionLabel()"
                  ></app-markdown-editor>
                </div>
              </div>
            </div>

            <!-- Preview Mode -->
            <ng-template #previewTpl>
              <div class="flex flex-col items-center gap-12 animate-in fade-in duration-700">
                <app-document-preview [data]="spec()"></app-document-preview>
              </div>
            </ng-template>

          </div>
        </section>
      </main>
    </div>
  `,
  styles: [`
    :host { display: block; height: 100%; }
    .no-print-break { page-break-inside: avoid; }
  `]
})
export class AppComponent {
  svc = inject(SpecService);
  spec = this.svc.spec;

  viewMode = signal<'edit' | 'preview'>('edit');
  activeSection = signal('cover');
  showTypeSelector = signal(true);

  sidebarItems = computed(() => {
    const baseItems = [
      { id: 'cover', label: 'Identity & Versioning', icon: 'file-text' },
      { id: 'control', label: 'Authorization Matrix', icon: 'users' },
      { id: 'intro', label: 'Technical Context', icon: 'info' },
      { id: 'business', label: 'Business Strategy', icon: 'target' },
    ];

    if (this.spec().specType === 'enhancement') {
      baseItems.push({ id: 'situation', label: 'Evolution Roadmap', icon: 'settings' });
    }

    return [
      ...baseItems,
      { id: 'scope', label: 'Project Boundaries', icon: 'clipboard-list' },
      { id: 'solution', label: 'Architecture Overview', icon: 'layout' },
      { id: 'tech', label: 'Technical Specifications', icon: 'settings' },
      { id: 'db_master', label: 'Database Warehouse', icon: 'layout' },
      { id: 'test', label: 'Validation Strategy', icon: 'check-circle-2' },
      { id: 'support', label: 'Operational Readiness', icon: 'shield-check' },
      { id: 'issues', label: 'Risk Logs', icon: 'clipboard-list' },
      { id: 'addendum', label: 'Support Documentation', icon: 'file-text' },
    ];
  });

  onTypeSelect(type: any) {
    this.svc.setSpecType(type);
    this.showTypeSelector.set(false);
  }

  currentSectionLabel() {
    return this.sidebarItems().find(i => i.id === this.activeSection())?.label || 'Specification Section';
  }

  getMarkdownValue(id: string): string {
    return (this.spec() as any)[id] || '';
  }

  print() {
    window.print();
  }
}
