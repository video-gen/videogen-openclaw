import { Type } from "typebox";

import type { DefinedTool, ToolFactory } from "../toolTypes";

const GUIDANCE_DOCUMENTS = [
  {
    name: "get_getting_started_guidance",
    label: "Getting started guidance",
    description:
      "How to verify the connection, which tool to use for a video (default: prompt_to_video_clip), and how to poll and deliver results.",
    markdown:
      "# Getting started with VideoGen\n\nAuthenticate with a VideoGen API key, then call `get_me` to verify the connection. Generation requires a VideoGen Pro plan.\n\nFor almost any video request, call `prompt_to_video_clip` with one prompt describing the whole video and leave `generationMode` unset (`AUTO`). It handles single shots, multi-shot edits with narration, and animated graphics up to 120 seconds. Use other workflows only for their inputs: `script_to_video` for a long script narrated word for word, `voiceover_to_video` for uploaded narration, `slideshow_to_video` for a PDF or deck, `video_to_video` to restyle an existing video, and `translate_video` to translate a video's speech. Use `storyboard_to_video` only when the user will edit scenes in VideoGen or asks for it. Use a `generate_*` or media-editing tool for one standalone asset.\n\nWorkflows, media tools, and exports are asynchronous. Keep the returned id and poll `get_workflow_run`, `get_tool_execution`, or `get_project_export` until `succeeded`, `failed`, or `cancelled`. VideoGen ids are opaque `vg_...` strings; store and pass them unchanged. Upload required files before starting workflows that consume them.",
  },
] as const;

export function buildGuidanceTools(tool: ToolFactory): DefinedTool[] {
  return GUIDANCE_DOCUMENTS.map((guidance) =>
    tool({
      name: guidance.name,
      label: guidance.label,
      description: guidance.description,
      parameters: Type.Object({}),
      execute: () => Promise.resolve({ markdown: guidance.markdown }),
    }),
  );
}
