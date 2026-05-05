import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MarkdownModule } from 'ngx-markdown';
import { SpecData } from '../../models/spec.model';

@Component({
  selector: 'app-document-preview',
  standalone: true,
  imports: [CommonModule, MarkdownModule],
  template: `
    <div id="print-doc" class="bg-white mx-auto shadow-2xl p-[1in] min-h-[11in] w-[8.5in] text-slate-800 font-serif leading-normal overflow-hidden print:shadow-none print:m-0 print:w-full">
      <!-- Cover Page -->
      <div class="h-[9in] flex flex-col justify-between border-b-2 border-slate-900 pb-12 mb-12">
        <div class="space-y-4">
          <p class="text-xl tracking-widest text-slate-400 font-sans font-bold uppercase">{{ data.companyName || 'CONFIDENTIAL' }}</p>
          <div class="h-1 w-24 bg-blue-600"></div>
        </div>
        
        <div class="space-y-6">
          <h1 class="text-6xl font-sans font-black tracking-tighter text-slate-900 leading-[0.9] uppercase">{{ data.projectTitle }}</h1>
          <p class="text-2xl font-sans font-light text-slate-500 tracking-tight">{{ data.documentSubtitle || 'Technical Specification Document' }}</p>
        </div>

        <div class="flex justify-between items-end font-sans">
          <div class="space-y-1">
            <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Version Control</p>
            <p class="text-lg font-bold">Release v{{ data.version }}</p>
          </div>
          <div class="text-right space-y-1">
            <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Effective Date</p>
            <p class="text-lg font-bold">{{ today | date:'mediumDate' }}</p>
          </div>
        </div>
      </div>

      <!-- Table of Contents -->
      <div class="page-break-after py-12 font-sans">
        <h1 class="text-2xl font-black mb-8 border-b pb-2">Table of Contents</h1>
        <div class="space-y-3 font-medium text-slate-600">
          <p>1. Introduction</p>
          <p>2. Basic Business Need</p>
          <p *ngIf="data.specType === 'enhancement'" class="pl-4">2.1 Current Situation vs Proposed Changes</p>
          <p>3. Scope</p>
          <p>4. Assumptions / Constraints</p>
          <p>5. Solution Overview / Expected Results</p>
          <p>6. Technical Solution Approach</p>
          <p>7. Test Strategy</p>
          <p>8. Operational Support Component Changes</p>
          <p>9. Database Changes Master</p>
          <p>10. Security & Compliance</p>
          <p>11. Open Issues</p>
          <p>12. Addendum</p>
        </div>
      </div>

      <!-- Content Sections -->
      <div class="py-12 space-y-16">
        <section>
          <h1 class="text-2xl font-black mb-6 border-b-4 border-slate-900 pb-2 uppercase font-sans">1. Introduction</h1>
          <div class="prose prose-slate max-w-none">
            <markdown [data]="data.introduction"></markdown>
          </div>
        </section>

        <section>
          <h1 class="text-2xl font-black mb-6 border-b-4 border-slate-900 pb-2 uppercase font-sans">2. Basic Business Need</h1>
          <div class="prose prose-slate max-w-none">
            <markdown [data]="data.businessNeed"></markdown>
          </div>
          
          <div *ngIf="data.specType === 'enhancement'" class="mt-8 space-y-8">
            <div class="p-6 bg-slate-50 border border-slate-200 rounded-xl">
              <h2 class="text-lg font-bold text-orange-700 mb-4">Current Situation (Existing State)</h2>
              <div class="prose prose-slate prose-sm max-w-none">
                <markdown [data]="data.currentSituation || '*Not specified*'"></markdown>
              </div>
            </div>
            <div class="p-6 bg-blue-50 border border-blue-200 rounded-xl">
              <h2 class="text-lg font-bold text-blue-700 mb-4">Proposed Changes / Fix</h2>
              <div class="prose prose-slate prose-sm max-w-none">
                <markdown [data]="data.proposedChanges || '*Not specified*'"></markdown>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h1 class="text-2xl font-black mb-6 border-b-4 border-slate-900 pb-2 uppercase font-sans">3. Scope</h1>
          <div class="grid grid-cols-2 gap-8">
            <div>
              <h2 class="text-lg font-bold mb-4 flex items-center gap-2 text-emerald-700">
                <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                3.1 In-scope
              </h2>
              <div class="prose prose-slate prose-sm max-w-none">
                <markdown [data]="data.scopeIn"></markdown>
              </div>
            </div>
            <div>
              <h2 class="text-lg font-bold mb-4 flex items-center gap-2 text-rose-700">
                <span class="w-2 h-2 rounded-full bg-rose-500"></span>
                3.2 Out-of-scope
              </h2>
              <div class="prose prose-slate prose-sm max-w-none">
                <markdown [data]="data.scopeOut"></markdown>
              </div>
            </div>
          </div>
        </section>

        <!-- Technical Section -->
        <section>
           <h1 class="text-2xl font-black mb-6 border-b-4 border-slate-900 pb-2 uppercase font-sans">6. Technical Solution Approach</h1>
           <div class="prose prose-slate max-w-none mb-8">
             <markdown [data]="data.technicalApproach"></markdown>
           </div>
           
           <h2 class="text-lg font-bold mb-4">6.1 Impacting Areas</h2>
           <table class="w-full border-collapse border border-slate-300 text-sm font-sans mb-8">
             <thead class="bg-slate-50">
               <tr>
                 <th class="border border-slate-300 p-2 text-left text-[10px] font-black uppercase">Layer</th>
                 <th class="border border-slate-300 p-2 text-left text-[10px] font-black uppercase">Object</th>
                 <th class="border border-slate-300 p-2 text-left text-[10px] font-black uppercase">Component ID</th>
               </tr>
             </thead>
             <tbody>
               <tr *ngFor="let item of data.impactingAreas">
                 <td class="border border-slate-300 p-2">{{ item.layer }}</td>
                 <td class="border border-slate-300 p-2">{{ item.objectName }}</td>
                 <td class="border border-slate-300 p-2">{{ item.componentId }}</td>
               </tr>
               <tr *ngIf="data.impactingAreas.length === 0">
                 <td colspan="3" class="border border-slate-300 p-4 text-center italic text-slate-400">No impacting areas listed</td>
               </tr>
             </tbody>
           </table>

           <h1 class="text-2xl font-black mb-6 border-b-4 border-slate-900 pb-2 uppercase font-sans mt-12">9. Database Changes Master</h1>
           <table class="w-full border-collapse border border-slate-300 text-sm font-sans mb-8">
             <thead class="bg-slate-50">
               <tr>
                 <th class="border border-slate-300 p-2 text-left w-20">Type</th>
                 <th class="border border-slate-300 p-2 text-left">Table / Object</th>
                 <th class="border border-slate-300 p-2 text-left">Change Description</th>
               </tr>
             </thead>
             <tbody>
               <tr *ngFor="let item of data.dbChanges">
                 <td class="border border-slate-300 p-2 font-bold">{{ item.type }}</td>
                 <td class="border border-slate-300 p-2">{{ item.tableName }}</td>
                 <td class="border border-slate-300 p-2">{{ item.action }}</td>
               </tr>
               <tr *ngIf="data.dbChanges.length === 0">
                 <td colspan="3" class="border border-slate-300 p-4 text-center italic text-slate-400">No database changes listed</td>
               </tr>
             </tbody>
           </table>

           <h2 class="text-lg font-bold mb-4">9.2 Deployment Scripts</h2>
           <div *ngIf="data.dbScripts" class="bg-slate-50 border p-4 rounded-lg font-mono text-[10px] whitespace-pre-wrap">
             {{ data.dbScripts }}
           </div>
           
           <h2 class="text-lg font-bold mt-8 mb-4">9.3 Package / logic Changes</h2>
           <div *ngIf="data.dbPackageChanges" class="bg-slate-50 border p-4 rounded-lg font-mono text-[10px] whitespace-pre-wrap">
             {{ data.dbPackageChanges }}
           </div>
        </section>

        <!-- Test Strategy -->
        <section>
          <h1 class="text-2xl font-black mb-6 border-b-4 border-slate-900 pb-2 uppercase font-sans">7. Test Strategy</h1>
          <div *ngFor="let stage of ['Functional', 'Integration', 'Regression']" class="mb-8 last:mb-0">
            <h2 class="text-lg font-bold mb-4 uppercase text-slate-500 tracking-widest">{{ stage }} Testing</h2>
            <table class="w-full border-collapse border border-slate-300 text-sm font-sans">
              <thead class="bg-slate-50">
                <tr>
                  <th class="border border-slate-300 p-2 text-left">Test Data / Scenario</th>
                  <th class="border border-slate-300 p-2 text-left">Expected Result</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let tc of getTestCases(stage)">
                  <td class="border border-slate-300 p-2">
                    <p class="font-bold underline mb-1">{{ tc.testData }}</p>
                    <p>{{ tc.scenario }}</p>
                  </td>
                  <td class="border border-slate-300 p-2">{{ tc.expectedResult }}</td>
                </tr>
                <tr *ngIf="getTestCases(stage).length === 0">
                  <td colspan="2" class="border border-slate-300 p-4 text-center italic text-slate-400">No {{ stage }} test cases listed</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- Final Sections -->
        <section>
          <h1 class="text-2xl font-black mb-6 border-b-4 border-slate-900 pb-2 uppercase font-sans">12. Addendum</h1>
          <div class="prose prose-slate max-w-none">
            <markdown [data]="data.addendum"></markdown>
          </div>
        </section>
      </div>
    </div>
  `,
  styles: [`
    .page-break-after { page-break-after: always; }
    @media print {
      body { background: white; }
      #print-doc { width: 100%; height: auto; margin: 0; padding: 0.5in; border: none; box-shadow: none; }
    }
  `]
})
export class DocumentPreviewComponent {
  @Input() data!: SpecData;
  today = new Date();

  getTestCases(stage: string) {
    return this.data.testCasesList.filter(tc => tc.stage === stage);
  }
}
