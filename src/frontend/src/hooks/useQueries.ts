import { useMutation } from "@tanstack/react-query";
import { useActor } from "./useActor";

export interface DemoFormData {
  name: string;
  email: string;
  company: string;
  industry: string;
  message: string;
}

export function useSubmitDemoRequest() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: DemoFormData) => {
      if (!actor) throw new Error("Not connected to backend");
      const fullMessage = data.industry
        ? `Industry: ${data.industry}\n\n${data.message}`
        : data.message;
      return actor.addDemoRequest(
        data.name,
        data.email,
        data.company,
        fullMessage,
      );
    },
  });
}

export function useSubscribeNewsletter() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (email: string) => {
      if (!actor) throw new Error("Not connected to backend");
      return actor.subscribeNewsletter(email);
    },
  });
}
