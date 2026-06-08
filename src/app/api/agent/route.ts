import {NextRequest} from "next/server";
import {OpenAIAgentsProvider} from "@corsair-dev/mcp";
import {Agent, run, tool} from "@openai/agents";
import {corsair} from "@/server/corsair";

export async function POST(req: NextRequest) {
  try {
    const {message} = await req.json();

    if (!message?.trim()) {
      return Response.json({message: "Message is required"}, {status: 400});
    }

    console.log("📨 Message:", message);

    const provider = new OpenAIAgentsProvider();
    const tools = provider.build({corsair, tool});
    console.log(
      "🛠 Tools:",
      tools.map((t) => t.name),
    );

    tools.forEach((t) => {
      (t as {parameters: object}).parameters = {
        type: "object",
        properties: {},
        additionalProperties: true,
      };
    });

    const agent = new Agent({
      name: "corsair-agent",
      model: "gpt-4.1",
      instructions: `
You are a GitHub assistant powered by Corsair.

When the user asks for GitHub data:

1. Call list_operations.
2. Find the relevant GitHub operation.
3. Call get_schema for that operation.
4. Execute the operation using run_script.
5. Return the actual data.

Never stop after listing operations.
Never ask the user for operation names.
Always execute the operation when enough information is available.

For repository requests:
- discover repository operations
- get the schema
- run the operation
- return repository names
`,
      tools,
    });
    const result = await run(
      agent,
     message,
    );

    console.log(result.finalOutput);
    return Response.json(
      {
        success: true,
        message: result.finalOutput,
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.error("❌ Agent Error:", error);

    return Response.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Unknown error occurred",
      },
      {
        status: 500,
      },
    );
  }
}


export async function GET() {
  try {
    const ops = await corsair.github.api.repositories.list({owner : "kunalmadoliya"});

    return Response.json(ops);
  } catch (err) {
    return Response.json(err);
  }
}