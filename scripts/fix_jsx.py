import os
import re

ROOT = r"c:\dryeye\client\src"
TAG_RE = re.compile(
    r"<(motion\.div|div)\b([^>]*?)(\/?)>|</(motion\.div|div)>"
)


def fix_file(path: str) -> bool:
    with open(path, encoding="utf-8") as f:
        text = f.read()

    result = []
    stack: list[str] = []
    last = 0
    changed = False

    for m in TAG_RE.finditer(text):
        result.append(text[last : m.start()])
        if m.group(1):
            tag = m.group(1)
            self_close = m.group(3) == "/"
            result.append(m.group(0))
            if not self_close:
                stack.append(tag)
        else:
            close_tag = m.group(4)
            if stack:
                expected = stack.pop()
                if expected == "div" and close_tag == "motion.div":
                    result.append("</div>")
                    changed = True
                elif expected == "motion.div" and close_tag == "motion.div":
                    result.append("</motion.div>")
                else:
                    result.append(m.group(0))
            else:
                result.append(m.group(0))
        last = m.end()

    result.append(text[last:])
    new_text = "".join(result)

    if changed:
        with open(path, "w", encoding="utf-8") as f:
            f.write(new_text)
    return changed


for dirpath, _, files in os.walk(ROOT):
    for name in files:
        if name.endswith((".tsx", ".jsx")):
            p = os.path.join(dirpath, name)
            if fix_file(p):
                print("fixed", p)
