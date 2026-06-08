import {OpenAIAgentsProvider} from "@corsair-dev/mcp";
import {Agent, run, tool} from "@openai/agents";
import {corsair} from "@/server/corsair";

async function main() {
  const provider = new OpenAIAgentsProvider();
  const tools = provider.build({corsair , tool})

  const agent = new Agent({
    name : "" , 
    model : " " , 
    inst
  })
}


main().catch(console.error)