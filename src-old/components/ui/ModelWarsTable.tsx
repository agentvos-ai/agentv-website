import { useState, useEffect } from 'react';
import { ChevronDown, ArrowUpRight, DollarSign, Zap } from 'lucide-react';
import leaderboardData from '../../data/leaderboard.json';
import { RankingTab } from '../../pages/ModelWars';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './table';
import { Badge } from './badge';
import { Button } from './button';
import { cn } from '../../lib/utils';

interface Props {
  activeTab: RankingTab;
}

const ModelWarsTable = ({ activeTab }: Props) => {
  const [subCategory, setSubCategory] = useState<string>('');
  const [data, setData] = useState(leaderboardData.global);

  // Reset sub-category when main tab changes
  useEffect(() => {
    if (activeTab === 'industries') setSubCategory('fintech');
    else if (activeTab === 'use-cases') setSubCategory('extraction');
    else setSubCategory('');
  }, [activeTab]);

  useEffect(() => {
    if (activeTab === 'global') {
      setData(leaderboardData.global);
    } else if (activeTab === 'industries' && subCategory) {
      const industryKey = subCategory as keyof typeof leaderboardData.industries;
      const records = (leaderboardData.industries[industryKey] || []).map(m => ({
        ...m,
        adapter: `${subCategory.charAt(0).toUpperCase() + subCategory.slice(1)} Adapter`,
        runs: 1200, latency: 1.4, cost: 0.012, state: 0.94, tool: 0.96
      }));
      setData(records);
    } else if (activeTab === 'use-cases' && subCategory) {
      const useCaseKey = subCategory as keyof typeof leaderboardData.useCases;
      const records = (leaderboardData.useCases[useCaseKey] || []).map(m => ({
        ...m,
        adapter: 'Optimized Logic',
        runs: 1000, latency: 1.2, cost: 0.01, state: 0.92, tool: 0.94
      }));
      setData(records);
    }
  }, [activeTab, subCategory]);

  const industryOptions = [
    { id: 'fintech', label: 'Fintech' },
    { id: 'healthcare', label: 'Healthcare' }
  ];

  const useCaseOptions = [
    { id: 'extraction', label: 'Extraction' },
    { id: 'summarization', label: 'Summarization' },
    { id: 'action_calling', label: 'Action Calling' }
  ];

  return (
    <div className="w-full">
      {/* Sub-navigation for categories */}
      {(activeTab === 'industries' || activeTab === 'use-cases') && (
        <div className="px-6 py-4 bg-white/[0.03] border-b border-white/5 flex items-center gap-6 overflow-x-auto no-scrollbar">
          <span className="text-[10px] font-mono text-text-muted uppercase tracking-widest whitespace-nowrap">
            Select {activeTab === 'industries' ? 'Industry' : 'Use Case'}:
          </span>
          <div className="flex gap-2">
            {(activeTab === 'industries' ? industryOptions : useCaseOptions).map(opt => (
              <button
                key={opt.id}
                onClick={() => setSubCategory(opt.id)}
                className={cn(
                  "px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all whitespace-nowrap",
                  subCategory === opt.id 
                    ? 'bg-accent-indigo/20 text-accent-indigo border border-accent-indigo/30' 
                    : 'bg-white/5 text-text-muted hover:text-white border border-transparent'
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}
      
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent border-white/5">
            <TableHead className="w-[80px] text-center px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em]">Rank</TableHead>
            <TableHead className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em]">Model / Adapter</TableHead>
            <TableHead className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em]">Reliability</TableHead>
            <TableHead className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em]">Runs</TableHead>
            <TableHead className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em]">Latency</TableHead>
            <TableHead className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em]">Cost / 1k</TableHead>
            <TableHead className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row, idx) => (
            <TableRow key={`${row.model}-${idx}`} className="group border-white/5">
              <TableCell className="px-6 py-6 text-center">
                <Badge 
                  variant={idx === 0 ? "premium" : idx === 1 ? "secondary" : idx === 2 ? "secondary" : "outline"}
                  className={cn(
                    "w-8 h-8 flex items-center justify-center p-0 text-xs font-black",
                    idx === 1 && "bg-slate-400/20 text-slate-300 border-slate-400/30",
                    idx === 2 && "bg-orange-400/20 text-orange-300 border-orange-400/30",
                    idx > 2 && "bg-white/5 text-text-muted border-none"
                  )}
                >
                  {idx + 1}
                </Badge>
              </TableCell>
              <TableCell className="px-6 py-6">
                <div className="flex flex-col">
                  <span className="font-bold text-white group-hover:text-accent-indigo transition-colors">{row.model}</span>
                  <span className="text-[10px] text-text-muted font-mono uppercase tracking-widest">{row.adapter}</span>
                </div>
              </TableCell>
              <TableCell className="px-6 py-6">
                <div className="flex items-center gap-3">
                  <span className="font-black text-xl tracking-tighter text-white">{(row.reliability * 100).toFixed(1)}%</span>
                  <div className="h-1.5 w-24 bg-white/5 rounded-full overflow-hidden hidden sm:block">
                    <div 
                      className="h-full bg-accent-green shadow-[0_0_10px_rgba(34,197,94,0.4)]" 
                      style={{ width: `${row.reliability * 100}%` }}
                    ></div>
                  </div>
                </div>
              </TableCell>
              <TableCell className="px-6 py-6 font-mono text-xs text-text-secondary">{(row.runs || 1000).toLocaleString()}</TableCell>
              <TableCell className="px-6 py-6">
                <div className="flex items-center gap-2 text-text-secondary">
                  <Zap className="w-3 h-3 text-accent-indigo" />
                  <span className="font-mono text-xs">{row.latency || 1.5}s</span>
                </div>
              </TableCell>
              <TableCell className="px-6 py-6">
                <div className="flex items-center gap-2 text-text-secondary">
                  <DollarSign className="w-3 h-3 text-accent-green" />
                  <span className="font-mono text-xs">${(row.cost || 0.01).toFixed(3)}</span>
                </div>
              </TableCell>
              <TableCell className="px-6 py-6 text-right">
                <button className="text-[10px] font-black uppercase tracking-widest text-text-muted hover:text-white flex items-center gap-2 ml-auto group/btn">
                  View Trace <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      
      <div className="p-6 bg-white/[0.02] border-t border-white/5 flex justify-center">
        <Button variant="ghost" size="sm" className="text-accent-indigo hover:text-white gap-2">
          Show All Models <ChevronDown className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default ModelWarsTable;
