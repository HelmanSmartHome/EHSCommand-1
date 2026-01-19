import { PageHeader } from '@/components/page-header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TrainingRecordScanner } from '@/components/ai/training-record-scanner';
import { ObservationRewriter } from '@/components/ai/observation-rewriter';
import { ActionSuggester } from '@/components/ai/action-suggester';
import { ToolboxTalkGenerator } from '@/components/ai/toolbox-talk-generator';
import { IncidentClassifier } from '@/components/ai/incident-classifier';
import { JhaGenerator } from '@/components/ai/jha-generator';
import { CommunicationGenerator } from '@/components/ai/communication-generator';
import {
  ScanLine,
  FilePenLine,
  ListChecks,
  Presentation,
  ShieldAlert,
  ClipboardList,
  Megaphone,
} from 'lucide-react';

export default function AiToolsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Tools Suite"
        description="Leverage AI to enhance efficiency and insights."
      />
      <Tabs defaultValue="scanner" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-7 h-auto">
          <TabsTrigger value="scanner">
            <ScanLine className="mr-2" />
            Scanner
          </TabsTrigger>
          <TabsTrigger value="rewriter">
            <FilePenLine className="mr-2" />
            Rewriter
          </TabsTrigger>
          <TabsTrigger value="suggester">
            <ListChecks className="mr-2" />
            Suggester
          </TabsTrigger>
          <TabsTrigger value="talk_generator">
            <Presentation className="mr-2" />
            Talk Gen
          </TabsTrigger>
          <TabsTrigger value="classifier">
            <ShieldAlert className="mr-2" />
            Classifier
          </TabsTrigger>
          <TabsTrigger value="jha_generator">
            <ClipboardList className="mr-2" />
            JHA Gen
          </TabsTrigger>
          <TabsTrigger value="comms_generator">
            <Megaphone className="mr-2" />
            Comms Gen
          </TabsTrigger>
        </TabsList>
        <TabsContent value="scanner">
          <TrainingRecordScanner />
        </TabsContent>
        <TabsContent value="rewriter">
          <ObservationRewriter />
        </TabsContent>
        <TabsContent value="suggester">
          <ActionSuggester />
        </TabsContent>
        <TabsContent value="talk_generator">
          <ToolboxTalkGenerator />
        </TabsContent>
        <TabsContent value="classifier">
          <IncidentClassifier />
        </TabsContent>
        <TabsContent value="jha_generator">
          <JhaGenerator />
        </TabsContent>
        <TabsContent value="comms_generator">
          <CommunicationGenerator />
        </TabsContent>
      </Tabs>
    </div>
  );
}
