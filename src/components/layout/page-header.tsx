import { Badge, Box, Heading, Text } from "@chakra-ui/react";
import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: ReactNode;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <Box as="header" pt={{ base: "10", md: "14" }} pb={{ base: "8", md: "10" }}>
      <Badge colorPalette="brand" variant="subtle" mb="4">
        {eyebrow}
      </Badge>
      <Heading
        as="h1"
        fontFamily="heading"
        fontSize={{ base: "3xl", md: "5xl" }}
        lineHeight="1.05"
        letterSpacing="-0.04em"
        mb="4"
      >
        {title}
      </Heading>
      <Text color="fg.muted" fontSize={{ base: "md", md: "lg" }} maxW="2xl" lineHeight="1.7">
        {description}
      </Text>
    </Box>
  );
}
