/**
 * Minimark node: either a text string or a [tag, props?, ...children] tuple.
 * This is the format Nuxt Content stores parsed markdown bodies in.
 */
export type MinimarkNode = string | [string, Record<string, unknown>?, ...MinimarkNode[]]

export interface MinimarkTree {
  type: string
  value?: MinimarkNode[]
}

function splitNode(node: [string, Record<string, unknown>?, ...MinimarkNode[]]): {
  tag: string
  props: Record<string, unknown>
  children: MinimarkNode[]
} {
  const [tag, maybeProps, ...rest] = node
  const hasProps = maybeProps !== null && typeof maybeProps === "object" && !Array.isArray(maybeProps)
  return {
    tag,
    props: hasProps ? maybeProps : {},
    children: hasProps ? rest : [maybeProps as MinimarkNode, ...rest],
  }
}

function renderInline(node: MinimarkNode): string {
  if (typeof node === "string") {
    return node
  }
  const { tag, props, children } = splitNode(node)
  const inner = children.map(renderInline).join("")
  switch (tag) {
    case "a":
      return `[${inner}](${props.href ?? ""})`
    case "strong":
    case "b":
      return `**${inner}**`
    case "em":
    case "i":
      return `*${inner}*`
    case "code":
      return `\`${inner}\``
    case "img":
      return `![${props.alt ?? ""}](${props.src ?? ""})`
    case "br":
      return "\n"
    case "style":
    case "script":
      return ""
    default:
      return inner
  }
}

function renderBlock(node: MinimarkNode): string {
  if (typeof node === "string") {
    return node
  }
  const { tag, props, children } = splitNode(node)
  const inner = () => children.map(renderInline).join("")
  const blocks = () => children.map(renderBlock).filter(Boolean).join("\n\n")

  switch (tag) {
    case "style":
    case "script":
      return ""
    case "h1": return `# ${inner()}`
    case "h2": return `## ${inner()}`
    case "h3": return `### ${inner()}`
    case "h4": return `#### ${inner()}`
    case "h5": return `##### ${inner()}`
    case "h6": return `###### ${inner()}`
    case "p": return inner()
    case "blockquote":
      return blocks().split("\n").map(line => `> ${line}`).join("\n")
    case "ul":
      return children.map(li => `- ${renderBlock(li)}`).join("\n")
    case "ol":
      return children.map((li, index) => `${index + 1}. ${renderBlock(li)}`).join("\n")
    case "li":
      return children
        .map((child) => {
          if (typeof child !== "string" && (child[0] === "ul" || child[0] === "ol")) {
            return `\n${renderBlock(child)}`
          }
          return renderInline(child)
        })
        .join("")
    case "pre": {
      // Raw code is stored in props.code, language in props.language
      const language = (props.language as string) || ""
      const code = (props.code as string) ?? inner()
      return `\`\`\`${language}\n${code.replace(/\n$/, "")}\n\`\`\``
    }
    case "hr":
      return "---"
    default:
      return blocks() || inner()
  }
}

/**
 * Converts a Nuxt Content minimark body to a markdown string (best effort).
 * Used to expose blog content as plain markdown for AI crawlers (llms-full.txt).
 */
export function minimarkToMarkdown(body: MinimarkTree | MinimarkNode[]): string {
  const value = Array.isArray(body) ? body : (body.value ?? [])
  return value.map(renderBlock).filter(Boolean).join("\n\n")
}
