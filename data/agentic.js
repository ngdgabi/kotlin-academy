window.ACADEMY_BLUEPRINTS = [
  {
    "id": "bp-ktor-mcp",
    "tier": "free",
    "tag": "MCP SERVER",
    "title": {
      "hu": "Ktor JSON-RPC 2.0 MCP Szerver",
      "en": "Ktor JSON-RPC 2.0 MCP Server",
      "zh": "Ktor JSON-RPC 2.0 MCP 服务器"
    },
    "summary": {
      "hu": "Coroutines-natív Ktor MCP végpont `kotlinx.serialization`-nel.",
      "en": "Coroutine-native Ktor MCP endpoint backed by `kotlinx.serialization`.",
      "zh": "基于协程原生 Ktor 与 `kotlinx.serialization` 的 MCP 端点。"
    },
    "code": "import io.ktor.http.*\nimport io.ktor.server.application.*\nimport io.ktor.server.request.*\nimport io.ktor.server.response.*\nimport io.ktor.server.routing.*\nimport kotlinx.serialization.*\nimport kotlinx.serialization.json.Json\n\n@Serializable\ndata class RpcReq(val id: Int, val method: String, val tool: String? = null)\n\nfun Application.mcpModule() {\n  val json = Json { ignoreUnknownKeys = true }\n  routing {\n    post(\"/api/mcp\") {\n      val req = json.decodeFromString<RpcReq>(call.receiveText())\n      val body = when (req.method) {\n        \"tools/list\" -> \"\"\"{\"jsonrpc\":\"2.0\",\"id\":${req.id},\"result\":{\"tools\":[{\"name\":\"weather_desk\"}]}}\"\"\"\n        \"tools/call\" -> \"\"\"{\"jsonrpc\":\"2.0\",\"id\":${req.id},\"result\":{\"content\":[{\"type\":\"text\",\"text\":\"Park: -2°C\"}]}}\"\"\"\n        else -> \"\"\"{\"jsonrpc\":\"2.0\",\"id\":${req.id},\"error\":{\"code\":-32601,\"message\":\"Not found\"}}\"\"\"\n      }\n      call.respondText(body, ContentType.Application.Json)\n    }\n  }\n}",
    "manifest": "plugins {\n  kotlin(\"jvm\") version \"2.1.0\"\n  kotlin(\"plugin.serialization\") version \"2.1.0\"\n}",
    "agentsMd": "# AGENTS.md — Kotlin 2.1 & Ktor MCP\n- Never use `!!` or `GlobalScope.launch`.\n- Always rethrow `CancellationException` inside `catch` blocks.\n- Verify every change with `./gradlew check test`.",
    "flow": {
      "hu": [
        "1. MCP kliens POST /api/mcp",
        "2. kotlinx.serialization dekódolás",
        "3. Allowlist tool futtatás",
        "4. JSON-RPC 2.0 válasz"
      ],
      "en": [
        "1. MCP client POSTs /api/mcp",
        "2. Decode via kotlinx.serialization",
        "3. Run allowlisted Kotlin tool",
        "4. Respond with JSON-RPC 2.0"
      ],
      "zh": [
        "1. MCP 客户端请求 POST /api/mcp",
        "2. kotlinx.serialization 解码",
        "3. 执行白名单 Kotlin 工具",
        "4. 返回 JSON-RPC 2.0 响应"
      ]
    }
  },
  {
    "id": "bp-compose-stream",
    "tier": "free",
    "tag": "FLOW STREAMING",
    "title": {
      "hu": "Ktor SSE `Flow<String>` + Compose ViewModel",
      "en": "Ktor SSE `Flow<String>` + Compose ViewModel",
      "zh": "Ktor SSE `Flow<String>` 与 Compose ViewModel"
    },
    "summary": {
      "hu": "Életciklus-tudatos streaming chat `Job.cancel()` leállítással.",
      "en": "Lifecycle-aware streaming chat with instant `Job.cancel()` stop control.",
      "zh": "具备生命周期感知与 `Job.cancel()` 即刻中断的流式聊天架构。"
    },
    "code": "class StreamingAgentVM(private val streamFn: (String) -> Flow<String>) : ViewModel() {\n  private val _text = MutableStateFlow(\"\")\n  val text: StateFlow<String> = _text.asStateFlow()\n  private var activeJob: Job? = null\n\n  fun send(prompt: String) {\n    activeJob?.cancel()\n    _text.value = \"\"\n    activeJob = viewModelScope.launch {\n      streamFn(prompt).collect { token -> _text.update { it + token } }\n    }\n  }\n  fun stop() { activeJob?.cancel() }\n}",
    "manifest": "// Use collectAsStateWithLifecycle() in Jetpack Compose + Ktor Client in commonMain",
    "agentsMd": "# AGENTS.md — Compose Streaming\n- Always collect `StateFlow` via `collectAsStateWithLifecycle()`.\n- Store BYOK keys in Android Keystore, never plain `SharedPreferences`.",
    "flow": {
      "hu": [
        "1. Compose elküldi a promptot",
        "2. Ktor preparePost SSE Flow",
        "3. _text.update atomi frissítés",
        "4. Stop -> activeJob.cancel()"
      ],
      "en": [
        "1. Compose submits prompt",
        "2. Ktor streams SSE Flow<String>",
        "3. Atomic _text.update into StateFlow",
        "4. Stop triggers activeJob.cancel()"
      ],
      "zh": [
        "1. Compose 提交提示词",
        "2. Ktor 流式输出 SSE Flow<String>",
        "3. 原子 _text.update 写入 StateFlow",
        "4. 点击停止触发 activeJob.cancel()"
      ]
    }
  },
  {
    "id": "bp-gradle-heal",
    "tier": "free",
    "tag": "SELF-HEALING",
    "title": {
      "hu": "`./gradlew check test` K2 Öngyógyító",
      "en": "`./gradlew check test` K2 Self-Healer",
      "zh": "`./gradlew check test` K2 自愈引擎"
    },
    "summary": {
      "hu": "Injekciómentes `ProcessBuilder` alapú Kotlin 2.1 + JUnit visszacsatoló.",
      "en": "Injection-free `ProcessBuilder` runner feeding K2 & JUnit errors back to agents.",
      "zh": "无注入风险的 `ProcessBuilder` 执行器，回传 K2 与 JUnit 诊断。"
    },
    "code": "import java.io.File\n\nfun verifyKotlinRepo(dir: File): Pair<Boolean, String> {\n  val proc = ProcessBuilder(\"./gradlew\", \"check\", \"test\")\n    .directory(dir)\n    .redirectErrorStream(true)\n    .start()\n  val log = proc.inputStream.bufferedReader().readText()\n  return (proc.waitFor() == 0) to log\n}",
    "manifest": "// build.gradle.kts: tasks.test { useJUnitPlatform() }",
    "agentsMd": "# AGENTS.md — K2 Self-Healing\n- Invoke Gradle via `ProcessBuilder` argument list (never `sh -c`).\n- Cap self-repair retries at 3 iterations.",
    "flow": {
      "hu": [
        "1. Ágens módosítja a .kt fájlt",
        "2. ProcessBuilder ./gradlew check test",
        "3. K2 fordító + detekt + runTest",
        "4. Hiba esetén diagnosztika vissza"
      ],
      "en": [
        "1. Agent patches .kt file",
        "2. Run ./gradlew check test via ProcessBuilder",
        "3. K2 compiler + static checks + runTest",
        "4. Feed diagnostics on red"
      ],
      "zh": [
        "1. 智能体修改 .kt 文件",
        "2. 通过 ProcessBuilder 运行 ./gradlew check test",
        "3. 执行 K2 编译、静态检查与 runTest",
        "4. 失败时回传诊断信息"
      ]
    }
  },
  {
    "id": "bp-pro-kmp-rag",
    "tier": "pro",
    "tag": "PRO KMP RAG",
    "title": {
      "hu": "[PRO] KMP `FloatArray` Lokális Vektor RAG",
      "en": "[PRO] KMP `FloatArray` On-Device Vector RAG",
      "zh": "[PRO] KMP `FloatArray` 端侧向量 RAG"
    },
    "summary": {
      "hu": "Primitív `FloatArray` rangsorolás `Dispatchers.Default`-on Android/iOS/JVM-re.",
      "en": "Unboxed `FloatArray` cosine ranking on `Dispatchers.Default` for Android, iOS & JVM.",
      "zh": "在 `Dispatchers.Default` 上运行跨端无装箱 `FloatArray` 余弦检索。"
    },
    "code": "data class VectorChunk(val id: String, val text: String, val vec: FloatArray)\n\nsuspend fun rankChunks(chunks: List<VectorChunk>, query: FloatArray, k: Int = 3): List<Pair<String, Float>> =\n  withContext(Dispatchers.Default) {\n    chunks\n      .map { it.id to cosineSim(it.vec, query) }\n      .sortedByDescending { it.second }\n      .take(k)\n  }",
    "manifest": "// 100% pure Kotlin in commonMain — zero reflection, zero boxing",
    "agentsMd": "# AGENTS.md — Pro KMP RAG\n- Run ranking inside `withContext(Dispatchers.Default)`.\n- Persist document chunks in Room / SQLDelight for instant offline launch.",
    "flow": {
      "hu": [
        "1. Kérdés -> FloatArray",
        "2. Dispatchers.Default háttérszál",
        "3. Top-K koszinusz rendezés",
        "4. Material 3 idézet-kártyák"
      ],
      "en": [
        "1. Embed query into FloatArray",
        "2. Switch to Dispatchers.Default",
        "3. Rank Top-K by cosine similarity",
        "4. Render Material 3 citation cards"
      ],
      "zh": [
        "1. 将查询编码为 FloatArray",
        "2. 切换至 Dispatchers.Default 后台",
        "3. 计算 Top-K 余弦相似度排序",
        "4. 渲染 Material 3 来源引用卡片"
      ]
    }
  },
  {
    "id": "bp-pro-kotlin-auditor",
    "tier": "pro",
    "tag": "PRO AUDITOR",
    "title": {
      "hu": "[PRO] Zero-Trust Kotlin Repo Auditor + Stripe",
      "en": "[PRO] Zero-Trust Kotlin Repo Auditor + Stripe",
      "zh": "[PRO] 零信任 Kotlin 代码库审计器与 Stripe"
    },
    "summary": {
      "hu": "`Path.startsWith` sandbox + `supervisorScope` + `./gradlew check test` + HMAC.",
      "en": "`Path.startsWith` sandbox + `supervisorScope` + `./gradlew check test` + constant-time HMAC.",
      "zh": "`Path.startsWith` 沙箱 + `supervisorScope` + `./gradlew check test` + 恒定时间 HMAC。"
    },
    "code": "suspend fun runProKotlinAudit(root: Path, relDir: String, isPro: Boolean): Pair<Boolean, String> {\n  require(isPro) { \"Pro entitlement required\" }\n  val safeDir = assertSafeWorkspacePath(root, relDir)\n  return withContext(Dispatchers.IO) { verifyKotlinRepo(safeDir.toFile()) }\n}",
    "manifest": "// Gate on Play Billing (Android) or Ktor constant-time Stripe HMAC (Web)",
    "agentsMd": "# AGENTS.md — Pro Kotlin Auditor\n- Enforce `assertSafeWorkspacePath` with `java.nio.file.Path`.\n- Always use `MessageDigest.isEqual` for webhook HMAC verification.",
    "flow": {
      "hu": [
        "1. Play Billing / Stripe HMAC jogosultság",
        "2. java.nio.file.Path sandbox kapu",
        "3. Párhuzamos AI + ./gradlew check test",
        "4. Hitelesített Compose / JSON jelentés"
      ],
      "en": [
        "1. Verify Play Billing / Stripe HMAC",
        "2. Enforce java.nio.file.Path sandbox",
        "3. Parallel AI + ./gradlew check test",
        "4. Stream verified Compose / JSON report"
      ],
      "zh": [
        "1. 校验 Play Billing / Stripe HMAC 权益",
        "2. 执行 java.nio.file.Path 沙箱门禁",
        "3. 并行 AI 审查与 ./gradlew check test",
        "4. 输出已验证的 Compose / JSON 报告"
      ]
    }
  }
];
