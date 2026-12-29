"use client";

import { Box, Button, Flex, Heading, Text } from "@chakra-ui/react";
import { useState } from "react";
import { LuCheck, LuClipboard } from "react-icons/lu";
import { useLabSettings } from "@/components/lab/lab-provider";
import { getLabSnippet } from "@/lib/lab-settings";

export function CodePanel() {
  const { settings } = useLabSettings();
  const snippet = getLabSnippet(settings);
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copySnippet() {
    try {
      let copied = false;
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(snippet);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        const textarea = document.createElement("textarea");
        textarea.value = snippet;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const ok = typeof document.execCommand === "function" && document.execCommand("copy");
        document.body.removeChild(textarea);
        if (!ok) throw new Error("No se pudo copiar");
      }
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <Box
      as="section"
      aria-labelledby="codigo-heading"
      rounded="xl"
      borderWidth="1px"
      borderColor="border"
      bg="bg.panel"
      p={{ base: "4", md: "6" }}
      minW="0"
    >
      <Flex align="center" justify="space-between" gap="3" mb="2" wrap="wrap">
        <Heading as="h2" id="codigo-heading" size="md">
          Snippet de Chakra UI
        </Heading>
        <Button size="sm" variant="outline" onClick={copySnippet}>
          {status === "copied" ? <LuCheck /> : <LuClipboard />}
          {status === "copied" ? "Copiado" : "Copiar snippet"}
        </Button>
      </Flex>
      <Text fontSize="sm" color="fg.muted" mb="4" lineHeight="1.6">
        El fragmento se actualiza con la paleta, el radio, la densidad y el movimiento activos.
      </Text>
      <Box
        as="pre"
        overflowX="auto"
        maxW="100%"
        rounded="lg"
        borderWidth="1px"
        borderColor="border"
        bg="bg.subtle"
        p="4"
        fontSize="xs"
        lineHeight="1.6"
        fontFamily="mono"
      >
        <Box as="code">{snippet}</Box>
      </Box>
      <Text
        role={status === "error" ? "alert" : "status"}
        aria-live="polite"
        fontSize="sm"
        mt="3"
        color={status === "error" ? "fg.error" : "fg.muted"}
      >
        {status === "copied"
          ? "Snippet copiado al portapapeles."
          : status === "error"
            ? "No se pudo copiar al portapapeles. Selecciona el texto manualmente."
            : "Puedes copiar el snippet para usarlo en tu proyecto."}
      </Text>
    </Box>
  );
}
