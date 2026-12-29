import { Box, Flex } from "@chakra-ui/react";
import { CodePanel } from "@/components/playground/code-panel";
import { PlaygroundControls } from "@/components/playground/playground-controls";
import { PlaygroundPreview } from "@/components/playground/playground-preview";

export function Playground() {
  return (
    <Box
      data-testid="playground"
      display="grid"
      gridTemplateColumns={{ base: "minmax(0, 1fr)", lg: "minmax(17rem, 20rem) minmax(0, 1fr)" }}
      gap="5"
      alignItems="start"
    >
      <PlaygroundControls />
      <Flex direction="column" gap="5" minW="0">
        <PlaygroundPreview />
        <CodePanel />
      </Flex>
    </Box>
  );
}
