"use client";

import { motion } from "framer-motion";
import { FinalReport } from "@/types";
import { 
  Eye, Search, Target, FileText, MessageSquare, 
  GitMerge, Lightbulb, Sparkles, ExternalLink, 
  AlertTriangle, CheckCircle, TrendingUp
} from "lucide-react";

interface ReportProps {
  report: FinalReport;
}

export default function Report({ report }: ReportProps) {
  const sections = [
    {
      id: "vision",
      title: "Visual Analysis",
      icon: Eye,
      color: "radar-cyan",
      content: report.vision,
    },
    {
      id: "research",
      title: "Market Research",
      icon: Search,
      color: "radar-blue",
      content: report.research,
    },
    {
      id: "positioning",
      title: "Positioning Analysis",
      icon: Target,
      color: "radar-purple",
      content: report.positioning,
    },
    {
      id: "critique",
      title: "Critical Analysis",
      icon: FileText,
      color: "radar-yellow",
      content: report.critique,
    },
    {
      id: "advocate",
      title: "Devil's Advocate",
      icon: MessageSquare,
      color: "radar-red",
      content: report.advocate,
    },
    {
      id: "synthesis",
      title: "Synthesis",
      icon: GitMerge,
      color: "radar-green",
      content: report.synthesis,
    },
    {
      id: "strategy",
      title: "Strategic Recommendations",
      icon: Lightbulb,
      color: "radar-orange",
      content: report.strategy,
    },
    {
      id: "generative",
      title: "Generated Improvements",
      icon: Sparkles,
      color: "radar-cyan",
      content: report.generative,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-storm-panel border border-storm-border rounded-xl p-6"
      >
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-bold text-text-primary mb-1">
              Teardown Report
            </h2>
            <a 
              href={report.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-radar-cyan hover:underline flex items-center gap-1 text-sm"
            >
              {report.url}
              <ExternalLink className="w-3 h-3" />
            </a>
            <p className="text-xs text-text-muted mt-1">
              Generated {new Date(report.timestamp).toLocaleString()}
            </p>
          </div>
          
          {/* Screenshot thumbnail */}
          {report.screenshot && (
            <div className="w-48 h-32 rounded-lg overflow-hidden border border-storm-border">
              <img 
                src={report.screenshot} 
                alt="Screenshot" 
                className="w-full h-full object-cover object-top"
              />
            </div>
          )}
        </div>
      </motion.div>

      {/* Sections */}
      {sections.map((section, index) => (
        <motion.div
          key={section.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-storm-panel border border-storm-border rounded-xl overflow-hidden"
        >
          {/* Section header */}
          <div className={`px-6 py-4 border-b border-storm-border bg-${section.color}/5`}>
            <div className="flex items-center gap-3">
              <section.icon className={`w-5 h-5 text-${section.color}`} />
              <h3 className="font-semibold text-text-primary">{section.title}</h3>
            </div>
          </div>
          
          {/* Section content */}
          <div className="p-6">
            <SectionContent content={section.content} sectionId={section.id} />
          </div>
        </motion.div>
      ))}

      {/* Generated Wireframe */}
      {report.generative?.wireframeSvg && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-storm-panel border border-storm-border rounded-xl p-6"
        >
          <h3 className="font-semibold text-text-primary mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-radar-cyan" />
            Generated Wireframe Suggestion
          </h3>
          <div 
            className="bg-white rounded-lg p-4"
            dangerouslySetInnerHTML={{ __html: report.generative.wireframeSvg }}
          />
        </motion.div>
      )}
    </div>
  );
}

function SectionContent({ content, sectionId }: { content: any; sectionId: string }) {
  if (!content) return <p className="text-text-muted">No data available</p>;

  // Render different content based on section type
  switch (sectionId) {
    case "vision":
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <InfoCard label="Layout" value={content.layout} />
            <InfoCard label="Hierarchy" value={content.hierarchy} />
            <InfoCard label="Color Scheme" value={content.colorScheme} />
            <InfoCard label="Typography" value={content.typography} />
          </div>
          <InfoCard label="Call to Action" value={content.cta} />
          <ListCard title="Strengths" items={content.strengths} icon={CheckCircle} color="green" />
          <ListCard title="Weaknesses" items={content.weaknesses} icon={AlertTriangle} color="red" />
          <ListCard title="Friction Points" items={content.frictionPoints} icon={AlertTriangle} color="yellow" />
        </div>
      );

    case "research":
      return (
        <div className="space-y-4">
          <InfoCard label="Company Overview" value={content.companyInfo} />
          <InfoCard label="Market Position" value={content.marketPosition} />
          {content.funding && <InfoCard label="Funding" value={content.funding} />}
          <ListCard title="Competitors" items={content.competitors} icon={Target} color="purple" />
        </div>
      );

    case "positioning":
      return (
        <div className="space-y-4">
          <InfoCard label="Value Proposition" value={content.valueProposition} />
          <InfoCard label="Target Audience" value={content.targetAudience} />
          <InfoCard label="Messaging" value={content.messaging} />
          <InfoCard label="Differentiation" value={content.differentiation} />
          <ListCard title="Weak Points" items={content.weakPoints} icon={AlertTriangle} color="yellow" />
        </div>
      );

    case "critique":
      return (
        <div className="space-y-4">
          <InfoCard label="Summary" value={content.summary} />
          <ListCard title="Key Findings" items={content.keyFindings} icon={CheckCircle} color="cyan" />
          <ListCard title="Opportunities" items={content.opportunities} icon={TrendingUp} color="green" />
          <ListCard title="Threats" items={content.threats} icon={AlertTriangle} color="red" />
        </div>
      );

    case "advocate":
      return (
        <div className="space-y-4">
          <ListCard title="Challenges to Findings" items={content.challenges} icon={MessageSquare} color="red" />
          <ListCard title="Counterpoints" items={content.counterpoints} icon={MessageSquare} color="orange" />
          <ListCard title="Risks of Recommendations" items={content.risksOfRecommendations} icon={AlertTriangle} color="yellow" />
        </div>
      );

    case "synthesis":
      return (
        <div className="space-y-4">
          <ListCard title="Resolved Findings" items={content.resolvedFindings} icon={CheckCircle} color="green" />
          <ListCard title="Uncertainties" items={content.uncertainties} icon={AlertTriangle} color="yellow" />
          {content.confidenceScores && (
            <div className="bg-storm-bg rounded-lg p-4">
              <h4 className="text-sm font-medium text-text-secondary mb-2">Confidence Scores</h4>
              <div className="space-y-2">
                {Object.entries(content.confidenceScores).map(([key, value]) => (
                  <div key={key} className="flex items-center gap-2">
                    <span className="text-xs text-text-muted w-32">{key}</span>
                    <div className="flex-1 bg-storm-border rounded-full h-2">
                      <div 
                        className="bg-radar-green h-full rounded-full"
                        style={{ width: `${(value as number) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-text-secondary">{Math.round((value as number) * 100)}%</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      );

    case "strategy":
      return (
        <div className="space-y-4">
          <ListCard title="Immediate Actions" items={content.immediate} icon={Lightbulb} color="red" />
          <ListCard title="Short-term (1-3 months)" items={content.shortTerm} icon={Lightbulb} color="yellow" />
          <ListCard title="Long-term (3-6 months)" items={content.longTerm} icon={Lightbulb} color="green" />
          <InfoCard label="Prioritization Rationale" value={content.prioritization} />
        </div>
      );

    case "generative":
      return (
        <div className="space-y-4">
          {content.ctaSuggestions && (
            <ListCard title="CTA Suggestions" items={content.ctaSuggestions} icon={Sparkles} color="cyan" />
          )}
          {content.messagingAlternatives && (
            <ListCard title="Messaging Alternatives" items={content.messagingAlternatives} icon={Sparkles} color="purple" />
          )}
        </div>
      );

    default:
      return <pre className="text-xs text-text-secondary">{JSON.stringify(content, null, 2)}</pre>;
  }
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-storm-bg rounded-lg p-4">
      <h4 className="text-xs font-medium text-text-muted uppercase tracking-wider mb-1">{label}</h4>
      <p className="text-sm text-text-primary">{value}</p>
    </div>
  );
}

function ListCard({ 
  title, 
  items, 
  icon: Icon, 
  color 
}: { 
  title: string; 
  items: string[]; 
  icon: any; 
  color: string;
}) {
  if (!items || items.length === 0) return null;
  
  return (
    <div className="bg-storm-bg rounded-lg p-4">
      <h4 className="text-sm font-medium text-text-secondary mb-2 flex items-center gap-2">
        <Icon className={`w-4 h-4 text-radar-${color}`} />
        {title}
      </h4>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="text-sm text-text-primary flex items-start gap-2">
            <span className={`text-radar-${color} mt-1`}>•</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
