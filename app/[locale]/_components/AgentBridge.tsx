"use client";

import { createAgent, registerTools } from "@ui-sdk/react/agent";
import { useEffect } from "react";

/**
 * Lets a browser agent read and operate ui-sdk controls.
 * Steps marked data-agent-confirm stay with the person.
 */
export default function AgentBridge() {
  useEffect(() => {
    const agent = createAgent({
      allow: (step) => !step.confirm,
    });
    const view = window as Window & { agent?: typeof agent };
    view.agent = agent;
    const unregister = registerTools(agent, {
      allow: (step) => !step.confirm,
    });
    return () => {
      unregister();
      if (view.agent === agent) delete view.agent;
    };
  }, []);

  return null;
}
