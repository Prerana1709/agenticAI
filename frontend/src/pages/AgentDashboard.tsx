import { useState } from 'react';
import { Bot, FileText, Calendar, UserCheck, FileCheck, ArrowLeft, Database, Sparkles, Zap, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { OnboardingAgentInterface } from '@/components/agents/OnboardingAgentInterface';
import { ResumeScreeningAgentInterface } from '@/components/agents/ResumeScreeningAgentInterface';
import { MeetingSchedulerAgentInterface } from '@/components/agents/MeetingSchedulerAgentInterface';
import { InterviewCoordinatorAgentInterface } from '@/components/agents/InterviewCoordinatorAgentInterface';
import { DocumentGenerationAgentInterface } from '@/components/agents/DocumentGenerationAgentInterface';
import { DatabaseManagerAgentInterface } from '@/components/agents/DatabaseManagerAgentInterface';

type AgentType = 
  | 'onboarding' 
  | 'resume-screening' 
  | 'meeting-scheduler' 
  | 'interview-coordinator' 
  | 'document-generation' 
  | 'database-manager' 
  | null;

const AGENTS = [
  {
    id: 'onboarding' as AgentType,
    name: 'Onboarding Automation',
    description: 'Automated onboarding workflows, document generation, and task management',
    icon: UserCheck,
    category: 'Automation',
  },
  {
    id: 'resume-screening' as AgentType,
    name: 'Resume Screening',
    description: 'Automatically screens resumes and matches candidates to job requirements',
    icon: FileText,
    category: 'AI Analysis',
  },
  {
    id: 'meeting-scheduler' as AgentType,
    name: 'Meeting Scheduler',
    description: 'Automated interview scheduling with conflict resolution',
    icon: Calendar,
    category: 'Scheduling',
  },
  {
    id: 'interview-coordinator' as AgentType,
    name: 'Interview Coordinator',
    description: 'Coordinates multi-round interviews, sends reminders, collects feedback',
    icon: UserCheck,
    category: 'Coordination',
  },
  {
    id: 'document-generation' as AgentType,
    name: 'Document Generation',
    description: 'Auto-generates offer letters, contracts, certificates',
    icon: FileCheck,
    category: 'Generation',
  },
  {
    id: 'database-manager' as AgentType,
    name: 'Database Manager',
    description: 'Natural language database queries and operations (find, insert, update, delete)',
    icon: Database,
    category: 'Data Management',
  },
];

export const AgentDashboard = () => {
  const [selectedAgent, setSelectedAgent] = useState<AgentType>(null);

  if (selectedAgent) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50/50 via-white to-blue-50/30">
        <div className="p-6 space-y-6">
          <div>
            <Button
              variant="ghost"
              onClick={() => setSelectedAgent(null)}
              className="mb-4 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Agents
            </Button>
          </div>

          {selectedAgent === 'onboarding' && <OnboardingAgentInterface />}
          {selectedAgent === 'resume-screening' && <ResumeScreeningAgentInterface />}
          {selectedAgent === 'meeting-scheduler' && <MeetingSchedulerAgentInterface />}
          {selectedAgent === 'interview-coordinator' && <InterviewCoordinatorAgentInterface />}
          {selectedAgent === 'document-generation' && <DocumentGenerationAgentInterface />}
          {selectedAgent === 'database-manager' && <DatabaseManagerAgentInterface />}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/50 via-white to-blue-50/30">
      <div className="p-6 md:p-8 lg:p-12 space-y-8">
        {/* Header Section */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-4 rounded-2xl shadow-lg shadow-blue-500/30">
                <Bot className="w-10 h-10 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Agent Dashboard
              </h1>
              <p className="text-gray-600 mt-2 text-lg">Intelligent HR Automation Platform</p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mt-8">
            <div className="bg-white border border-blue-100 rounded-xl p-4 hover:border-blue-300 transition-all shadow-sm hover:shadow-md">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <Sparkles className="w-5 h-5 text-gray-700" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">{AGENTS.length}</p>
                  <p className="text-sm text-gray-600">AI Agents</p>
                </div>
              </div>
            </div>
            <div className="bg-white border border-blue-100 rounded-xl p-4 hover:border-blue-300 transition-all shadow-sm hover:shadow-md">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <Zap className="w-5 h-5 text-gray-700" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">100%</p>
                  <p className="text-sm text-gray-600">Automated</p>
                </div>
              </div>
            </div>
            <div className="bg-white border border-blue-100 rounded-xl p-4 hover:border-blue-300 transition-all shadow-sm hover:shadow-md">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-gray-700" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">24/7</p>
                  <p className="text-sm text-gray-600">Available</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Agent Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {AGENTS.map((agent) => {
            const Icon = agent.icon;
            return (
              <div
                key={agent.id}
                className="group"
              >
                <Card
                  className="relative bg-white border border-blue-100 hover:border-blue-300 transition-all duration-300 cursor-pointer overflow-hidden h-full shadow-sm hover:shadow-lg hover:shadow-blue-100/50"
                  onClick={() => setSelectedAgent(agent.id)}
                >
                  <CardHeader className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-4 rounded-xl shadow-md shadow-blue-500/25 group-hover:scale-105 transition-all duration-300">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                        {agent.category}
                      </span>
                    </div>
                    <CardTitle className="text-xl text-slate-800 group-hover:text-blue-700 transition-colors">
                      {agent.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                      {agent.description}
                    </p>
                    <Button
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white transition-all duration-300 border-0 shadow-md shadow-blue-500/25"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedAgent(agent.id);
                      }}
                    >
                      <span className="flex items-center justify-center gap-2">
                        Launch Agent
                        <ArrowLeft className="w-4 h-4 rotate-[-90deg] group-hover:translate-y-[-1px] transition-transform" />
                      </span>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};