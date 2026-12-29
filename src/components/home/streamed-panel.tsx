import { Badge, Box, Card, Flex, Heading, Progress, Separator, Text } from "@chakra-ui/react";
import { connection } from "next/server";

function formatServerTime() {
  return new Intl.DateTimeFormat("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(new Date());
}

export async function StreamedPanel() {
  await connection();
  await new Promise((resolve) => setTimeout(resolve, 400));
  const serverTime = formatServerTime();

  return (
    <Card.Root
      rounded="xl"
      borderColor="brand.200"
      bg="bg.panel"
      shadow="sm"
      data-testid="streamed-panel"
    >
      <Card.Header>
        <Flex align="center" justify="space-between" gap="3" wrap="wrap">
          <Heading as="h3" size="md">
            Contenido en streaming
          </Heading>
          <Badge colorPalette="green" variant="subtle">
            Resuelto en el servidor
          </Badge>
        </Flex>
      </Card.Header>
      <Card.Body gap="4">
        <Text color="fg.muted" fontSize="sm" lineHeight="1.7">
          Este bloque se renderiza después del shell inicial mediante{" "}
          <Box as="code" fontFamily="mono" fontSize="sm">
            &lt;Suspense&gt;
          </Box>{" "}
          y{" "}
          <Box as="code" fontFamily="mono" fontSize="sm">
            connection()
          </Box>
          . Chakra inyecta sus estilos durante el streaming gracias a{" "}
          <Box as="code" fontFamily="mono" fontSize="sm">
            useServerInsertedHTML
          </Box>
          .
        </Text>
        <Separator />
        <Flex align="center" justify="space-between" gap="3" wrap="wrap">
          <Text fontSize="sm" color="fg.muted">
            Hora de render en servidor
          </Text>
          <Text fontFamily="mono" fontSize="sm" fontWeight="semibold">
            {serverTime}
          </Text>
        </Flex>
        <Progress.Root value={72} colorPalette="brand" size="sm">
          <Progress.Track>
            <Progress.Range />
          </Progress.Track>
        </Progress.Root>
      </Card.Body>
    </Card.Root>
  );
}
