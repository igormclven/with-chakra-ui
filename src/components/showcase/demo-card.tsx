import { Box, SimpleGrid, type BoxProps } from "@chakra-ui/react";
import type { ReactNode } from "react";

interface DemoCardProps extends BoxProps {
  title: string;
  description?: string;
  wide?: boolean;
  children: ReactNode;
}

export function DemoCard({ title, description, wide = false, children, ...rest }: DemoCardProps) {
  return (
    <Box
      as="section"
      gridColumn={wide ? "1 / -1" : undefined}
      minW="0"
      rounded="xl"
      borderWidth="1px"
      borderColor="border"
      bg="bg.panel"
      p={{ base: "4", md: "6" }}
      {...rest}
    >
      <Box
        as="h2"
        fontSize="sm"
        fontWeight="bold"
        letterSpacing="0.06em"
        textTransform="uppercase"
        color="fg.muted"
        mb="1"
      >
        {title}
      </Box>
      {description ? (
        <Box as="p" fontSize="sm" color="fg.muted" lineHeight="1.6" mb="4">
          {description}
        </Box>
      ) : (
        <Box mb="4" />
      )}
      {children}
    </Box>
  );
}

export function DemoGrid({ children }: { children: ReactNode }) {
  return (
    <SimpleGrid columns={{ base: 1, lg: 2 }} gap="5" alignItems="start">
      {children}
    </SimpleGrid>
  );
}
