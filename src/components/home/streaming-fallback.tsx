import { Box, Flex, Skeleton, SkeletonText, Text } from "@chakra-ui/react";

export function StreamingFallback() {
  return (
    <Box
      rounded="xl"
      borderWidth="1px"
      borderColor="border"
      bg="bg.panel"
      p="6"
      as="output"
      aria-busy="true"
    >
      <Flex justify="space-between" align="center" gap="3" mb="4">
        <Skeleton height="6" width="14rem" rounded="md" />
        <Skeleton height="6" width="8rem" rounded="full" />
      </Flex>
      <SkeletonText noOfLines={3} gap="3" />
      <Box pt="4">
        <Skeleton height="3" width="100%" rounded="full" />
      </Box>
      <Text srOnly>Cargando contenido en streaming…</Text>
    </Box>
  );
}
