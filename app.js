const $ = (id) => document.getElementById(id);
const read = (id) => $(id).value.trim();
const json = (obj) => JSON.stringify(obj, null, 2);
const allowed = (id) => /^[a-zA-Z0-9._-]+$/.test(id);
function request(path, body) {
  const data = json(body).replaceAll("'", "'\\''");
  return `curl -fsS https://api.modbapi.com/v1/${path} \\\n  -H "Authorization: Bearer ${"${MODB_API_KEY:?Set MODB_API_KEY}"}" \\\n  -H 'Content-Type: application/json' \\\n  --data-raw '${data}'`;
}

function build() {
  const model = read("model"),
    prompt = read("prompt"),
    video = model.includes("video");
  $("video").hidden = !video;
  if (video && read("task")) {
    if (!allowed(read("task"))) throw Error("任务 ID 仅支持字母、数字、点、短横线和下划线");
    const cmd = `curl -fsS -H "Authorization: Bearer $MODB_API_KEY" https://api.modbapi.com/v1/videos/${read("task")}`;
    return `# 查询进度，不重复提交\n${cmd}\n\n# 显示 completed 后再下载\n${cmd}/content -o clip.mp4`;
  }
  if (!prompt) throw Error("请输入画面描述");
  if (!video) return request("images/generations", { model, prompt, n: 1 });
  const duration = Number(read("duration")),
    resolution = read("resolution");
  if (!Number.isInteger(duration) || duration < 1 || duration > 15)
    throw Error("请输入 1 至 15 的整数秒");
  if (model === "grok-imagine-video" && resolution === "1080p")
    throw Error("基础版请改用 480p 或 720p");
  const tip =
    model.endsWith("lite") && resolution === "1080p" ? "# Lite 的 1080p 来自 720p 放大\n" : "";
  return (
    tip +
    request("videos", { model, prompt, duration, metadata: { resolution, ratio: read("ratio") } })
  );
}

function refresh() {
  $("copy").textContent = "复制结果";
  try {
    $("result").textContent = build();
    $("copy").disabled = $("save").disabled = false;
  } catch (e) {
    $("result").textContent = e.message;
    $("copy").disabled = $("save").disabled = true;
  }
}
$("settings").addEventListener("input", refresh);
$("settings").onsubmit = (e) => e.preventDefault();
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("result").textContent);
    $("copy").textContent = "已复制";
  } catch {
    $("copy").textContent = "请手动选中复制";
  }
};
$("save").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([$("result").textContent], { type: "text/plain" }));
  a.download =
    location.pathname.split("/").filter(Boolean).at(-1)?.replace("index.html", "recipe") + ".txt" ||
    "recipe.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
};
refresh();
