window.ACADEMY_LESSONS_PART2 = [
  {
    "id": "l28",
    "num": 28,
    "track": "coroutines",
    "tier": "free",
    "title": {
      "hu": "Ktor Client: KMP HTTP & SSE Streaming",
      "en": "Ktor Client for KMP HTTP & Streaming",
      "zh": "使用 Ktor Client 实现跨平台 HTTP 与流式传输"
    },
    "summary": {
      "hu": "Tiszta Kotlin aszinkron HTTP kliens Androidra, iOS-re és JVM-re.",
      "en": "Call REST and streaming AI APIs identically across Android, iOS, and JVM with Ktor.",
      "zh": "使用 Ktor 在 Android、iOS 与 JVM 上以统一代码调用 REST 与流式 AI 接口。"
    },
    "code": "val client = HttpClient {\n  install(ContentNegotiation) { json(Json { ignoreUnknownKeys = true }) }\n}\n// val status: Health = client.get(\"https://api.example.com/health\").body()",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "plugin",
            "v": "ContentNegotiation + kotlinx.serialization"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Ktor Client natívan integrálódik a `kotlinx.serialization`-nel és a coroutines-szel.",
          "en": "Ktor Client integrates natively with `kotlinx.serialization` and coroutines.",
          "zh": "Ktor Client 原生集成 `kotlinx.serialization` 与协程。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "crossPlatform",
            "v": "Android + iOS + JVM"
          }
        ],
        "out": [
          "Typed KMP HTTP client configured"
        ],
        "explain": {
          "hu": "Közös hálózati réteg egyetlen `commonMain` modulból!",
          "en": "One shared networking layer straight from `commonMain`!",
          "zh": "在 `commonMain` 中编写一套共享网络层！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Ktor Client + `HttpStatement.execute { ... }` támogatja a soronkénti SSE token-olvasást Androidon és iOS-en is!",
      "en": "Ktor's `preparePost(...).execute { ... }` streams SSE lines cleanly across Android and iOS!",
      "zh": "Ktor 的 `preparePost(...).execute` 可在 Android 与 iOS 上顺畅逐行读取 SSE！"
    },
    "quiz": {
      "q": {
        "hu": "Miért választják egyre többen a Ktor Client-et Retrofit helyett modern Kotlin/KMP projektekben?",
        "en": "Why do many modern Kotlin & KMP teams choose Ktor Client over Retrofit?",
        "zh": "为何现代 Kotlin 与 KMP 团队常选用 Ktor Client 替代 Retrofit？"
      },
      "opts": [
        {
          "hu": "100% Kotlin + coroutines-natív, reflexió-mentes és fut Androidon, iOS-en, JVM-en és Weben is",
          "en": "100% Kotlin coroutine-native, reflection-free, and portable across Android, iOS, JVM, and Web",
          "zh": "100% Kotlin 协程原生、无反射，跨 Android/iOS/JVM/Web 全平台运行"
        },
        {
          "hu": "Mert nem támogatja a JSON-t",
          "en": "Does not support JSON",
          "zh": "不支持 JSON"
        },
        {
          "hu": "Mert blokkoló szálakat használ",
          "en": "Uses blocking threads",
          "zh": "使用阻塞线程"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Egységes hálózati stack kliensen és szerveren egyaránt.",
        "en": "Unified Kotlin networking stack across client and server.",
        "zh": "实现客户端与服务端统一的 Kotlin 网络栈。"
      }
    }
  },
  {
    "id": "l29",
    "num": 29,
    "track": "coroutines",
    "tier": "free",
    "title": {
      "hu": "Ktor Server: Gyors Kotlin Backend és MCP Végpont",
      "en": "Ktor Server: Lightweight Kotlin Backend",
      "zh": "Ktor Server：轻量级 Kotlin 后端与 MCP 路由"
    },
    "summary": {
      "hu": "Tömör DSL alapú HTTP/SSE/MCP szerver JVM-re.",
      "en": "Build ultra-clean coroutine-native HTTP and MCP servers with Ktor DSL.",
      "zh": "使用协程原生的 Ktor DSL 构建极简 HTTP 与 MCP 服务器。"
    },
    "code": "fun Application.module() {\n  routing {\n    get(\"/api/health\") {\n      call.respondText(\"\"\"{\"ok\":true,\"engine\":\"ktor\"}\"\"\", ContentType.Application.Json)\n    }\n  }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "route",
            "v": "GET /api/health"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minden Ktor route handler eleve `suspend` blokk, így nulla blokkoló szál!",
          "en": "Every Ktor route handler is natively `suspend` for high concurrency!",
          "zh": "每个 Ktor 路由处理器原生支持 `suspend`，高并发无阻塞！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "status",
            "v": "200 OK"
          }
        ],
        "out": [
          "200 OK {\"ok\":true,\"engine\":\"ktor\"}"
        ],
        "explain": {
          "hu": "Percek alatt felállítható belőle egy teljes JSON-RPC 2.0 MCP szerver.",
          "en": "Scales cleanly into a complete JSON-RPC 2.0 MCP server.",
          "zh": "可轻松扩展为完整的 JSON-RPC 2.0 MCP 服务器。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Ktor Server + `kotlinx.serialization` ideális Kotlin vállalati MCP gateway-ekhez!",
      "en": "Ktor Server + `kotlinx.serialization` makes an ideal enterprise Kotlin MCP gateway!",
      "zh": "Ktor Server 搭配 `kotlinx.serialization` 是企业级 Kotlin MCP 网关的理想组合！"
    },
    "quiz": {
      "q": {
        "hu": "Miért kezel a Ktor Server könnyedén több ezer párhuzamos SSE kapcsolatot?",
        "en": "Why does Ktor Server handle thousands of concurrent SSE connections efficiently?",
        "zh": "为何 Ktor Server 能轻松承载数千个并发 SSE 连接？"
      },
      "opts": [
        {
          "hu": "Mert minden kérés könnyűsúlyú Kotlin coroutine-ként fut, nem foglal 1 OS szálat / kapcsolat",
          "en": "Because every request runs as a lightweight coroutine instead of pinning an OS thread",
          "zh": "每个请求以轻量级协程运行，无需为每个连接独占一个系统线程"
        },
        {
          "hu": "Mert letiltja a TCP-t",
          "en": "Disables TCP",
          "zh": "禁用 TCP"
        },
        {
          "hu": "Mert statikus HTML-t szolgál",
          "en": "Serves static files only",
          "zh": "只服务静态文件"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A nem-blokkoló Netty/CIO motor + coroutines kiváló ágens streaminghez.",
        "en": "Non-blocking CIO/Netty engines plus coroutines excel at AI streaming.",
        "zh": "非阻塞 CIO/Netty 引擎搭配协程极度契合 AI 流式场景。"
      }
    }
  },
  {
    "id": "l30",
    "num": 30,
    "track": "coroutines",
    "tier": "free",
    "title": {
      "hu": "Coroutines Tesztelés `runTest`-tel (Virtuális Idő)",
      "en": "Testing Coroutines with runTest & Virtual Time",
      "zh": "使用 runTest 与虚拟时间测试协程"
    },
    "summary": {
      "hu": "5 másodperces `delay()` és timeout tesztelése 2 milliszekundum alatt!",
      "en": "Test 5-second `delay()` and timeout logic in 2 milliseconds using virtual time!",
      "zh": "借助虚拟时钟在 2 毫秒内测完 5 秒 `delay()` 与超时逻辑！"
    },
    "code": "@Test\nfun timeoutTriggersCleanly() = runTest {\n  val res = runToolBounded { delay(10_000); \"late\" }\n  assertEquals(\"Tool timed out after 5s\", res)\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "virtualTime",
            "v": "0ms -> 5000ms (instant)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `runTest` automatikusan előretekeri a virtuális órát, így nem kell valódi 5 másodpercet várni!",
          "en": "`runTest` auto-advances virtual time so 5-second timeouts run instantaneously!",
          "zh": "`runTest` 自动快进虚拟时钟，5 秒超时测试瞬间完成！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "assertion",
            "v": "PASS in 3ms"
          }
        ],
        "out": [
          "PASS: timeoutTriggersCleanly (3ms)"
        ],
        "explain": {
          "hu": "A tesztek így gyorsak és 100%-ban determinisztikusak CI-ban.",
          "en": "Tests remain blazing fast and 100% flake-free in CI.",
          "zh": "测试在 CI 中既极速又 100% 稳定无抖动。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Soha ne használj `Thread.sleep()`-et tesztekben — a `runTest` + `advanceTimeBy` másodpercek ezreit spórolja meg!",
      "en": "Never use `Thread.sleep()` in tests—`runTest` saves minutes on every agent verification cycle!",
      "zh": "测试中绝不用 `Thread.sleep()`，`runTest` 为每次智能体验证节省大量时间！"
    },
    "quiz": {
      "q": {
        "hu": "Miért fut le 3 ms alatt egy 10 másodperces `delay(10_000)` teszt `runTest`-ben?",
        "en": "Why does a test containing `delay(10_000)` finish in ~3ms inside `runTest`?",
        "zh": "为何包含 `delay(10_000)` 的测试在 `runTest` 中只需约 3ms？"
      },
      "opts": [
        {
          "hu": "A `kotlinx-coroutines-test` virtuális időütemezője azonnal átugorja az üres várakozást",
          "en": "`kotlinx-coroutines-test` advances virtual time immediately instead of sleeping real wall time",
          "zh": "`kotlinx-coroutines-test` 的虚拟时钟直接跳过空闲等待而非真实休眠"
        },
        {
          "hu": "Kihagyja az assertet",
          "en": "Skips assertions",
          "zh": "跳过断言"
        },
        {
          "hu": "Letiltja a `delay`-t",
          "en": "Ignores timeouts",
          "zh": "忽略超时"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Gyors, determinisztikus tesztelés timeoutokhoz, retry-hoz és debounce-hoz.",
        "en": "Fast deterministic testing for timeouts, retries, and debounce.",
        "zh": "为超时、重试与防抖提供极速且确定性的测试能力。"
      }
    }
  },
  {
    "id": "l31",
    "num": 31,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Compose UI Tesztelés (`createComposeRule`)",
      "en": "Compose UI Testing with Semantics",
      "zh": "基于语义树的 Compose UI 测试"
    },
    "summary": {
      "hu": "Felhasználói kattintások és akadálymentességi szövegek ellenőrzése.",
      "en": "Verify rendered text, clicks, and accessibility nodes via `ComposeTestRule`.",
      "zh": "通过 `ComposeTestRule` 验证文本、点击与无障碍语义节点。"
    },
    "code": "@Test\nfun showsZeroDegreesSafely() {\n  composeRule.setContent { WeatherChip(name = \"Hill\", tempC = 0) }\n  composeRule.onNodeWithText(\"Hill: 0°C\").assertIsDisplayed()\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "tree",
            "v": "Compose Semantics Tree"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Compose tesztelés a szemantikai fán keres — ugyanazon, amit a TalkBack képernyőolvasó lát!",
          "en": "Compose UI tests query the same semantics tree used by TalkBack!",
          "zh": "Compose UI 测试查询的正是 TalkBack 屏幕阅读器所看到的语义树！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "assertion",
            "v": "PASS"
          }
        ],
        "out": [
          "PASS: showsZeroDegreesSafely"
        ],
        "explain": {
          "hu": "Bizonyítja, hogy a `0°C` valóban látható és nem esett ki hibás null-ellenőrzés miatt.",
          "en": "Proves `0°C` renders visibly instead of vanishing.",
          "zh": "验证 `0°C` 真实可见而非被错误空值判断隐藏。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Kombináld a tiszta JVM unit teszteket (ms) és a Compose UI teszteket a teljes körű ágens-minőségért.",
      "en": "Pair fast JVM unit tests with Compose semantics tests for full-stack confidence.",
      "zh": "结合极速 JVM 单元测试与 Compose 语义测试获得全栈信心。"
    },
    "quiz": {
      "q": {
        "hu": "Melyik adatstruktúrán keresnek a Compose `onNodeWithText` és `onNodeWithContentDescription` tesztek?",
        "en": "Which tree do Compose's `onNodeWithText` and `onNodeWithContentDescription` query?",
        "zh": "Compose 的 `onNodeWithText` 与 `onNodeWithContentDescription` 查询的是哪棵树？"
      },
      "opts": [
        {
          "hu": "A Compose szemantikai (Semantics) fán, amely az akadálymentességet is hajtja",
          "en": "The Compose Semantics tree that also powers accessibility (TalkBack)",
          "zh": "驱动无障碍（TalkBack）的 Compose 语义树"
        },
        {
          "hu": "Egy XML DOM-on",
          "en": "An XML DOM",
          "zh": "XML DOM"
        },
        {
          "hu": "SQLite táblán",
          "en": "SQLite tables",
          "zh": "SQLite 表"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így minden UI teszt egyben akadálymentességi ellenőrzés is!",
        "en": "Every UI test doubles as an accessibility verification!",
        "zh": "每个 UI 测试同时也是无障碍语义验证！"
      }
    }
  },
  {
    "id": "l32",
    "num": 32,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Biztonságos Titok-tárolás Android Keystore-ral",
      "en": "Android Keystore & Encrypted Secrets",
      "zh": "Android Keystore 与加密密钥存储"
    },
    "summary": {
      "hu": "BYOK API kulcsok hardveres védelme sima `SharedPreferences` helyett.",
      "en": "Protect user BYOK tokens with hardware-backed Android Keystore encryption.",
      "zh": "用硬件级 Android Keystore 加密保护用户 BYOK 令牌，绝不明文存储。"
    },
    "code": "object KeyValidator {\n  fun isValidBearer(token: String): Boolean {\n    val clean = token.trim()\n    return clean.length >= 20 && !clean.contains(\" \")\n  }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "storage",
            "v": "Android Keystore + DataStore (encrypted)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A titkosítatlan `SharedPreferences` olvasható backupból vagy rootolt eszközről — mindig titkosíts!",
          "en": "Plain `SharedPreferences` leaks in backups—always encrypt keys via Android Keystore!",
          "zh": "明文 `SharedPreferences` 易泄漏——务必通过 Android Keystore 加密存储密钥！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "valid",
            "v": "true"
          }
        ],
        "out": [
          "Validated BYOK token before encrypted save"
        ],
        "explain": {
          "hu": "Play Console biztonsági ellenőrzésnél a hardcoded `sk-...` kulcs azonnali elutasítást von maga után!",
          "en": "Hardcoded API keys trigger automated Google Play Console security alerts!",
          "zh": "硬编码 API 密钥会触发 Google Play Console 自动安全告警！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Ellenőriztesd a repo-auditor ágenssel, hogy egyetlen `.kt` vagy `build.gradle.kts` fájl se tartalmazzon élő kulcsot!",
      "en": "Have your repo auditor flag any live API key accidentally committed to `.kt` or Gradle files.",
      "zh": "让代码库审计智能体扫描并拦截任何误提交到 `.kt` 或 Gradle 的密钥！"
    },
    "quiz": {
      "q": {
        "hu": "Miért ne mentsünk el LLM API kulcsot sima, titkosítatlan `SharedPreferences`-be?",
        "en": "Why shouldn't you store an LLM API key in plain unencrypted `SharedPreferences`?",
        "zh": "为何不能把 LLM API 密钥存于明文 `SharedPreferences` 中？"
      },
      "opts": [
        {
          "hu": "Mert sima XML fájlként tárolódik, ami backup/root esetén kompromittálódhat; Android Keystore titkosítás kell",
          "en": "It is stored as plain XML vulnerable to extraction; use Android Keystore encryption instead",
          "zh": "它以明文 XML 存储易被提取，必须使用 Android Keystore 加密"
        },
        {
          "hu": "Mert nem tárol Stringet",
          "en": "Cannot store strings",
          "zh": "不能存字符串"
        },
        {
          "hu": "Mert letiltja a Compose-t",
          "en": "Disables Compose",
          "zh": "禁用 Compose"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A hardveres kulcstár védi a felhasználó pénzbe kerülő API kvótáját.",
        "en": "Hardware-backed encryption protects user API billing quotas.",
        "zh": "硬件级密钥库切实守护用户的付费 API 额度。"
      }
    }
  },
  {
    "id": "l33",
    "num": 33,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Room + Flow Helyi Adatbázis (Offline-First)",
      "en": "Offline-First Persistence with Room & Flow",
      "zh": "基于 Room 与 Flow 的离线优先持久化"
    },
    "summary": {
      "hu": "Fordítási időben ellenőrzött SQL lekérdezések reaktív `Flow` kimenettel.",
      "en": "Write compile-time-verified SQL queries returning live reactive `Flow`s with Room.",
      "zh": "用 Room 编写编译期校验的 SQL 查询并返回实时响应式 `Flow`。"
    },
    "code": "@Dao\ninterface PromptDao {\n  @Query(\"SELECT * FROM prompts ORDER BY createdAt DESC\")\n  fun observeAll(): Flow<List<PromptEntity>>\n\n  @Insert(onConflict = OnConflictStrategy.REPLACE)\n  suspend fun upsert(entity: PromptEntity)\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "sqlVerified",
            "v": "at compile time"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Room fordítási időben ellenőrzi az SQL szintaxist és oszlopneveket!",
          "en": "Room verifies SQL syntax and column names at compile time!",
          "zh": "Room 在编译期即严格校验 SQL 语法与列名！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "return",
            "v": "Flow<List<PromptEntity>>"
          }
        ],
        "out": [
          "Live Room query wired to Compose UI"
        ],
        "explain": {
          "hu": "Amikor `upsert` fut, a `Flow` automatikusan frissíti a Compose listát!",
          "en": "Inserting a row automatically pushes updates to the collecting Compose UI!",
          "zh": "执行 `upsert` 后，`Flow` 自动推送最新列表给 Compose 界面！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Offline-first Android AI alkalmazásokban a Room tárolja a chat-történetet és a lokális RAG dokumentum-chunkokat.",
      "en": "Store offline chat logs and local RAG chunks in Room for instant zero-network startup.",
      "zh": "在离线优先 Android AI 应用中用 Room 存储聊天记录与本地 RAG 切片。"
    },
    "quiz": {
      "q": {
        "hu": "Mi történik, ha elírsz egy oszlopnevet egy Room `@Query` SQL lekérdezésben?",
        "en": "What happens if you misspell a column name inside a Room `@Query`?",
        "zh": "如果在 Room `@Query` 中拼错列名会发生什么？"
      },
      "opts": [
        {
          "hu": "A projekt már fordításkor (build időben) hibát jelez",
          "en": "The build fails immediately at compile time",
          "zh": "项目在编译期即刻报错拦截"
        },
        {
          "hu": "Csak produkcióban derül ki",
          "en": "Only fails in production",
          "zh": "仅在生产环境报错"
        },
        {
          "hu": "Csendben üres listát ad",
          "en": "Silently returns empty",
          "zh": "静默返回空列表"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kiváló determinisztikus védőháló ágens által írt SQL lekérdezésekhez.",
        "en": "An ideal deterministic guardrail for agent-written SQL queries.",
        "zh": "对智能体编写的 SQL 查询是极佳的编译期安全网。"
      }
    }
  },
  {
    "id": "l34",
    "num": 34,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "WorkManager Megbízható Háttér-szinkronhoz",
      "en": "Reliable Background Work with WorkManager",
      "zh": "使用 WorkManager 执行可靠后台任务"
    },
    "summary": {
      "hu": "Hálózat- és akkumulátor-tudatos háttérfeladatok újraindítás után is.",
      "en": "Schedule guaranteed deferrable background sync and indexing with WorkManager.",
      "zh": "用 WorkManager 调度支持约束条件与重启恢复的可靠后台任务。"
    },
    "code": "class RagIndexWorker(ctx: Context, params: WorkerParameters) : CoroutineWorker(ctx, params) {\n  override suspend fun doWork(): Result {\n    return try {\n      indexPendingDocs()\n      Result.success()\n    } catch (_: IOException) {\n      Result.retry()\n    }\n  }\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "base",
            "v": "CoroutineWorker"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `CoroutineWorker` natívan támogatja a `suspend doWork()` metódust.",
          "en": "`CoroutineWorker` runs `suspend doWork()` cleanly on background threads.",
          "zh": "`CoroutineWorker` 原生支持在后台线程执行 `suspend doWork()`。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "backoff",
            "v": "Result.retry()"
          }
        ],
        "out": [
          "Scheduled automatic exponential retry"
        ],
        "explain": {
          "hu": "A `WorkManager` megőrzi a feladatot eszköz-újraindítás után is és tiszteli a Doze módot.",
          "en": "`WorkManager` persists jobs across reboots and respects Android Doze mode.",
          "zh": "`WorkManager` 在设备重启后依然可靠执行并遵循 Android 省电策略。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Nagy dokumentumtár lokális RAG indexelését tedd `WorkManager` alá `Constraints(requiresBatteryNotLow = true)` feltétellel!",
      "en": "Run heavy local RAG indexing via `WorkManager` with `requiresBatteryNotLow = true`.",
      "zh": "将重型本地 RAG 建索引交给 `WorkManager` 并设置电量充足约束。"
    },
    "quiz": {
      "q": {
        "hu": "Mikor válassz `WorkManager`-t sima `viewModelScope.launch` helyett Androidon?",
        "en": "When should you choose `WorkManager` over `viewModelScope.launch` on Android?",
        "zh": "在 Android 上何时应选择 `WorkManager` 而非 `viewModelScope.launch`？"
      },
      "opts": [
        {
          "hu": "Ha a feladatnak (pl. szinkronizálás, indexelés) garantáltan le kell futnia akkor is, ha a felhasználó bezárja az appot",
          "en": "When work (sync, indexing, upload) must reliably finish even after the user leaves the app",
          "zh": "当同步、建索引或上传等任务即使用户退出应用也必须可靠完成时"
        },
        {
          "hu": "Egy gomb animációjához",
          "en": "For button animations",
          "zh": "用于按钮动画"
        },
        {
          "hu": "UI szöveg szűréséhez",
          "en": "For instant UI filtering",
          "zh": "用于界面即时过滤"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `viewModelScope` bezárul az app elhagyásakor, a `WorkManager` viszont garantáltan befejezi.",
        "en": "`viewModelScope` cancels on exit, whereas `WorkManager` guarantees completion.",
        "zh": "`viewModelScope` 随页面销毁取消，而 `WorkManager` 保证最终完成。"
      }
    }
  },
  {
    "id": "l35",
    "num": 35,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Akadálymentesség (TalkBack) és `semantics`",
      "en": "Accessibility (TalkBack) & Compose Semantics",
      "zh": "无障碍设计 (TalkBack) 与语义配置"
    },
    "summary": {
      "hu": "Tiszta `contentDescription`, `liveRegion` és 48dp érintési célok.",
      "en": "Meet WCAG & Play Store accessibility with `contentDescription`, `liveRegion`, and 48dp targets.",
      "zh": "通过 `contentDescription`、`liveRegion` 与 48dp 触控区满足无障碍标准。"
    },
    "code": "Text(\n  text = statusText,\n  modifier = Modifier.semantics { liveRegion = LiveRegionMode.Polite }\n)",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "liveRegion",
            "v": "LiveRegionMode.Polite"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `LiveRegionMode.Polite` felolvastatja a TalkBack-kel az aszinkron ágens-állapotot.",
          "en": "`LiveRegionMode.Polite` lets TalkBack announce async agent updates cleanly.",
          "zh": "`LiveRegionMode.Polite` 让 TalkBack 礼貌播报异步智能体状态更新。"
        }
      },
      {
        "line": 0,
        "state": [
          {
            "k": "touchTarget",
            "v": ">= 48.dp"
          }
        ],
        "out": [
          "Accessible status region configured"
        ],
        "explain": {
          "hu": "A Material 3 `IconButton` automatikusan biztosítja a minimum `48.dp` érintési területet.",
          "en": "Material 3 `IconButton` enforces the 48dp minimum touch target automatically.",
          "zh": "Material 3 `IconButton` 自动保证不小于 48dp 的可点击热区。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Minden `Icon(...)` kapjon beszédes `contentDescription`-t (vagy `null`-t, ha kizárólag dekoratív)!",
      "en": "Give every meaningful `Icon(...)` a localized `contentDescription` (or `null` if purely decorative).",
      "zh": "为每个有意义的 `Icon(...)` 提供本地化 `contentDescription`（纯装饰则设为 `null`）。"
    },
    "quiz": {
      "q": {
        "hu": "Milyen minimális érintési célméretet (touch target) ajánl az Android/Material 3 akadálymentességi útmutató?",
        "en": "What minimum touch target size does Android Material 3 accessibility recommend?",
        "zh": "Android Material 3 无障碍指南推荐的最小触控目标尺寸是多少？"
      },
      "opts": [
        {
          "hu": "`48.dp x 48.dp`",
          "en": "`48.dp x 48.dp`",
          "zh": "`48.dp x 48.dp`"
        },
        {
          "hu": "`12.dp x 12.dp`",
          "en": "`12.dp x 12.dp`",
          "zh": "`12.dp x 12.dp`"
        },
        {
          "hu": "`200.dp x 200.dp`",
          "en": "`200.dp x 200.dp`",
          "zh": "`200.dp x 200.dp`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A 48dp biztosítja a pontos, kényelmes érintést minden felhasználó számára.",
        "en": "48dp ensures comfortable, accurate tapping for all users.",
        "zh": "48dp 确保所有用户都能准确舒适地点击。"
      }
    }
  },
  {
    "id": "l36",
    "num": 36,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "R8 / ProGuard Kód-zsugorítás és Keep Szabályok",
      "en": "R8 Shrinking & Keep Rules for Release Builds",
      "zh": "R8 代码混淆压缩与 Keep 规则"
    },
    "summary": {
      "hu": "Kisebb APK/AAB méret és `kotlinx.serialization` biztonságos működése kiadásban.",
      "en": "Shrink release APKs safely with R8 without breaking serialized models.",
      "zh": "使用 R8 安全缩减发布版 APK 体积，避免破坏序列化模型。"
    },
    "code": "// build.gradle.kts (release)\nbuildTypes {\n  release {\n    isMinifyEnabled = true\n    isShrinkResources = true\n  }\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "R8",
            "v": "isMinifyEnabled = true"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az R8 eltávolítja a holt kódot és jelentősen felgyorsítja az Android indulást.",
          "en": "R8 strips unused bytecode and boosts release startup performance.",
          "zh": "R8 剔除无用字节码并显著提升发布版启动速度。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "resources",
            "v": "shrunk"
          }
        ],
        "out": [
          "Release AAB shrunk & verified"
        ],
        "explain": {
          "hu": "A `kotlinx.serialization` automatikusan szállítja a saját consumer ProGuard szabályait — nem törik el R8 alatt!",
          "en": "`kotlinx.serialization` bundles consumer keep rules so models survive R8 cleanly!",
          "zh": "`kotlinx.serialization` 自带混淆保护规则，在 R8 下稳健运行！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Mindig teszteld a `release` buildet is Play Store feltöltés előtt — a reflexiós hibák csak R8 alatt buknak ki!",
      "en": "Always smoke-test your R8-minified release build before uploading to Google Play!",
      "zh": "上传 Google Play 前务必实测 R8 混淆后的 release 包！"
    },
    "quiz": {
      "q": {
        "hu": "Miért hasznos a `isMinifyEnabled = true` a Google Play release buildben?",
        "en": "Why enable `isMinifyEnabled = true` for Google Play release builds?",
        "zh": "为何发布 Google Play 构建时应启用 `isMinifyEnabled = true`？"
      },
      "opts": [
        {
          "hu": "Az R8 eltávolítja a fel nem használt kódot, optimalizálja a bájtkódot és csökkenti az AAB méretet",
          "en": "R8 removes dead code, optimizes bytecode, and shrinks AAB download size",
          "zh": "R8 删除死代码、优化字节码并大幅减小 AAB 下载体积"
        },
        {
          "hu": "Lassítja az alkalmazást",
          "en": "Slows down the app",
          "zh": "拖慢应用"
        },
        {
          "hu": "Kikapcsolja a Kotlint",
          "en": "Disables Kotlin",
          "zh": "禁用 Kotlin"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kombináld `isShrinkResources = true`-val a még kisebb kiadásért.",
        "en": "Combine with `isShrinkResources = true` for lean releases.",
        "zh": "配合 `isShrinkResources = true` 实现极致精简安装包。"
      }
    }
  },
  {
    "id": "l37",
    "num": 37,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Google Play Billing Library & Jogosultság",
      "en": "Google Play Billing & Pro Entitlements",
      "zh": "Google Play 计费与 Pro 权益验证"
    },
    "summary": {
      "hu": "Előfizetések ellenőrzése és kötelező `acknowledgePurchase` nyugtázás.",
      "en": "Verify Play Billing purchases and acknowledge them promptly within 3 days.",
      "zh": "校验 Play Billing 购买记录并在 3 天内及时确认（acknowledge）。"
    },
    "code": "fun isProEntitled(purchases: List<Pair<String, Boolean>>): Boolean =\n  purchases.any { (productId, acknowledged) ->\n    productId == \"ngd_kotlin_pro\" && acknowledged\n  }",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "productId",
            "v": "\"ngd_kotlin_pro\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "Play Billingben minden sikeres vásárlást nyugtázni (`acknowledgePurchase`) kell 3 napon belül, különben a Google automatikusan visszatéríti!",
          "en": "Play Billing requires calling `acknowledgePurchase` within 3 days or Google auto-refunds!",
          "zh": "Play Billing 要求 3 天内调用 `acknowledgePurchase`，否则 Google 会自动退款！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "acknowledged",
            "v": "true"
          },
          {
            "k": "pro",
            "v": "unlocked"
          }
        ],
        "out": [
          "Play Billing Pro entitlement active"
        ],
        "explain": {
          "hu": "Produkcióban a nyugtázást és ellenőrzést mindig a saját Kotlin/Ktor backendeden végezd!",
          "en": "In production, verify purchase tokens on your own Kotlin/Ktor backend!",
          "zh": "生产环境务必在自有 Kotlin/Ktor 后端校验购买令牌！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Google Play irányelvek szerint Android app digitális kurzus-feloldásához Play Billing kötelező (weben Stripe)!",
      "en": "Google Play policy requires Play Billing for in-app Android digital unlocks (Stripe on web).",
      "zh": "Google Play 政策要求 Android 应用内数字课程解锁使用 Play Billing（Web 端用 Stripe）。"
    },
    "quiz": {
      "q": {
        "hu": "Mi történik, ha elfelejted nyugtázni (`acknowledgePurchase`) egy Google Play vásárlást 3 napon belül?",
        "en": "What happens if your app fails to call `acknowledgePurchase` within 3 days on Google Play?",
        "zh": "如果未在 3 天内对 Google Play 购买调用 `acknowledgePurchase` 会发生什么？"
      },
      "opts": [
        {
          "hu": "A Google Play automatikusan visszatéríti a vásárlást a felhasználónak",
          "en": "Google Play automatically refunds the purchase",
          "zh": "Google Play 会自动向用户退款"
        },
        {
          "hu": "Semmi",
          "en": "Nothing",
          "zh": "无任何影响"
        },
        {
          "hu": "Duplán terheli a kártyát",
          "en": "Double-charges the card",
          "zh": "双倍扣款"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A szerveroldali ellenőrzés + nyugtázás kritikus a fizetős indulásnál.",
        "en": "Backend verification + acknowledgment is critical for paid launch.",
        "zh": "后端校验加及时确认是付费上线的关键环节。"
      }
    }
  },
  {
    "id": "l38",
    "num": 38,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Compose Stability & Strong Skipping (Kotlin 2.1)",
      "en": "Compose Strong Skipping Mode in Kotlin 2.1",
      "zh": "Kotlin 2.1 的 Compose 强跳过模式"
    },
    "summary": {
      "hu": "Automatikus lambda-memoizálás és még kevesebb felesleges újrakompozíció.",
      "en": "Enjoy automatic lambda memoization and smarter skipping in Kotlin 2.1 Compose.",
      "zh": "在 Kotlin 2.1 Compose 中自动享受 Lambda 记忆化与更智能重组跳过。"
    },
    "code": "@Immutable\ndata class LessonChip(val id: String, val title: String)\n\n@Composable\nfun LessonRow(chip: LessonChip, onOpen: (String) -> Unit) {\n  TextButton(onClick = { onOpen(chip.id) }) { Text(chip.title) }\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "annotation",
            "v": "@Immutable"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Kotlin 2.0.20+/2.1-ben a Strong Skipping alapértelmezett, automatikusan memoizálja a lambdákat!",
          "en": "Strong Skipping is enabled by default in Kotlin 2.0.20+/2.1 and auto-memoizes lambdas!",
          "zh": "Kotlin 2.0.20+/2.1 默认开启 Strong Skipping，自动记忆化 Lambda！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "recomposition",
            "v": "skipped when unchanged"
          }
        ],
        "out": [
          "Row skipped cleanly when sibling updates"
        ],
        "explain": {
          "hu": "Az `@Immutable` továbbra is hasznos dokumentáció és `kotlinx.collections.immutable` társ.",
          "en": "`@Immutable` paired with immutable collections keeps complex trees razor fast.",
          "zh": "`@Immutable` 配合不可变集合让复杂组件树保持极致流畅。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Használj `ImmutableList`-et (`kotlinx.collections.immutable`) nagy Compose kártya-tömbökhöz!",
      "en": "Pair `@Immutable` with `kotlinx.collections.immutable` for large Compose state lists.",
      "zh": "大型 Compose 列表状态建议搭配 `kotlinx.collections.immutable`。"
    },
    "quiz": {
      "q": {
        "hu": "Mit automatizál a Kotlin 2.1 Compose Strong Skipping módja?",
        "en": "What does Compose Strong Skipping mode automate in Kotlin 2.1?",
        "zh": "Kotlin 2.1 的 Compose Strong Skipping 模式自动完成了什么？"
      },
      "opts": [
        {
          "hu": "Alapból memoizálja a stabil/instabil paraméterű lambdákat és skippelhetővé teszi a legtöbb composable-t",
          "en": "Auto-memoizes lambdas and makes even unstable-parameter composables skippable via instance equality",
          "zh": "自动记忆化 Lambda 并通过实例相等让更多可组合函数可跳过重组"
        },
        {
          "hu": "Kikapcsolja a gombokat",
          "en": "Disables buttons",
          "zh": "禁用按钮"
        },
        {
          "hu": "Eltörli az Android SDK-t",
          "en": "Removes Android SDK",
          "zh": "移除 Android SDK"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Jelentős FPS javulás manuális `remember { { ... } }` boilerplate nélkül.",
        "en": "Major frame-rate win without manual `remember { { ... } }` clutter.",
        "zh": "无需手写大量 `remember` 样板即可获得显著帧率提升。"
      }
    }
  },
  {
    "id": "l39",
    "num": 39,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Play Store Data Safety és Engedély-minimalizálás",
      "en": "Play Store Data Safety & Minimal Permissions",
      "zh": "Google Play 数据安全与最小权限原则"
    },
    "summary": {
      "hu": "Csak valóban szükséges jogosultságok és pontos adatvédelmi nyilatkozat.",
      "en": "Request minimal Android permissions and align telemetry with Play Data Safety.",
      "zh": "遵循最小权限原则并确保遥测与 Play 数据安全表单完全一致。"
    },
    "code": "// AndroidManifest.xml — request ONLY what you truly need:\n// <uses-permission android:name=\"android.permission.INTERNET\" />\n// Never request READ_EXTERNAL_STORAGE or ACCESS_FINE_LOCATION without clear UX justification!",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "permissions",
            "v": "INTERNET only"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minden felesleges veszélyes engedély csökkenti a letöltési konverziót és növeli a Play elutasítás kockázatát.",
          "en": "Unneeded dangerous permissions hurt install conversion and trigger Play rejections.",
          "zh": "多余的敏感权限既拉低安装转化，也容易触发 Play 拒审。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "compliance",
            "v": "Data Safety aligned"
          }
        ],
        "out": [
          "Play Store compliance checklist green"
        ],
        "explain": {
          "hu": "Ha van felhasználói fiók az appban, kötelező az alkalmazáson belüli és webes fióktörlési útvonal!",
          "en": "Apps with user accounts must provide both in-app and web account deletion paths!",
          "zh": "提供账号体系的应用必须同时提供应用内与网页端账号注销入口！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Futtass pre-submission Play compliance auditot az ágenssel: ellenőrizze a manifestet, a fióktörlést és a Data Safety nyilatkozatot!",
      "en": "Have your agent audit `AndroidManifest.xml`, account deletion, and Data Safety declarations pre-upload!",
      "zh": "发版前让智能体审查 `AndroidManifest.xml`、账号注销路径与数据安全声明！"
    },
    "quiz": {
      "q": {
        "hu": "Mi kötelező a Google Play szabályzata szerint minden olyan Android appban, amely felhasználói fiók létrehozását kínálja?",
        "en": "What does Google Play require for any Android app offering user account creation?",
        "zh": "根据 Google Play 政策，提供用户账号注册的 Android 应用必须具备什么功能？"
      },
      "opts": [
        {
          "hu": "Könnyen elérhető fióktörlési lehetőség az alkalmazáson belül ÉS egy külső webes linken is",
          "en": "An easy account-deletion flow inside the app AND via a public web URL",
          "zh": "应用内及公开网页链接均提供便捷的账号删除入口"
        },
        {
          "hu": "Kötelező GPS engedély",
          "en": "Mandatory GPS permission",
          "zh": "强制要求 GPS 权限"
        },
        {
          "hu": "Nincs semmilyen követelmény",
          "en": "No requirement",
          "zh": "没有任何要求"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az egyik leggyakoribb Google Play elutasítási ok — tervezd be már az 1. napon!",
        "en": "One of the top Play Console rejection reasons—build it from day one!",
        "zh": "这是最常见的 Google Play 拒审原因之一，从第一天就应设计好！"
      }
    }
  },
  {
    "id": "l40",
    "num": 40,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Strukturált Naplózás & Ktor CallLogging",
      "en": "Structured Logging & Observability in Kotlin",
      "zh": "Kotlin 结构化日志与 Ktor 请求观测"
    },
    "summary": {
      "hu": "JSON naplózás correlation ID-val és érzékeny fejlécek maszkolásával.",
      "en": "Emit structured JSON logs with request correlation IDs and redacted auth headers.",
      "zh": "输出带请求关联 ID 且自动脱敏认证头的结构化 JSON 日志。"
    },
    "code": "data class AuditLog(val traceId: String, val tool: String, val latencyMs: Long, val ok: Boolean)\n\nfun formatLog(entry: AuditLog): String =\n  \"\"\"{\"traceId\":\"${entry.traceId}\",\"tool\":\"${entry.tool}\",\"ms\":${entry.latencyMs},\"ok\":${entry.ok}}\"\"\"",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "traceId",
            "v": "req-9f2a"
          },
          {
            "k": "latencyMs",
            "v": "42"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minden tool-hívás és LLM kérés egyedi `traceId`-val követhető végig.",
          "en": "Every tool call and LLM request carries a unique `traceId`.",
          "zh": "每次工具调用与 LLM 请求均携带唯一 `traceId`。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "log",
            "v": "structured JSON"
          }
        ],
        "out": [
          "{\"traceId\":\"req-9f2a\",\"tool\":\"weather\",\"ms\":42,\"ok\":true}"
        ],
        "explain": {
          "hu": "Soha ne naplózd az `Authorization` fejlécet vagy a nyers API kulcsot!",
          "en": "Never log `Authorization` headers or raw API tokens!",
          "zh": "切勿在日志中打印 `Authorization` 头或明文 API 密钥！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Strukturált Kotlin naplók könnyedén elemezhetők OpenTelemetry-vel és segítik az ágens-költségek optimalizálását.",
      "en": "Structured logs feed straight into OpenTelemetry dashboards to monitor agent spend.",
      "zh": "结构化日志可直接接入 OpenTelemetry 看板监控智能体延迟与成本。"
    },
    "quiz": {
      "q": {
        "hu": "Mely mezőt TILOS nyersen kiírni a strukturált szerver- vagy klienslogba?",
        "en": "Which field must NEVER be printed raw into structured logs?",
        "zh": "哪个字段严禁以明文形式打印到结构化日志中？"
      },
      "opts": [
        {
          "hu": "`Authorization` Bearer tokenek, jelszavak és API kulcsok",
          "en": "`Authorization` Bearer tokens, passwords, and API keys",
          "zh": "`Authorization` Bearer 令牌、密码与 API 密钥"
        },
        {
          "hu": "`traceId`",
          "en": "`traceId`",
          "zh": "`traceId`"
        },
        {
          "hu": "`latencyMs`",
          "en": "`latencyMs`",
          "zh": "`latencyMs`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A log-higiénia elengedhetetlen produkciós biztonsági alapszabály.",
        "en": "Strict log redaction is a non-negotiable production security rule.",
        "zh": "严格的日志脱敏是不可妥协的生产安全底线。"
      }
    }
  },
  {
    "id": "l41",
    "num": 41,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "LLM Streaming Ktor Client-tel (`Flow<String>`)",
      "en": "Streaming LLM Tokens with Ktor & Flow",
      "zh": "用 Ktor 与 Flow 流式消费 LLM Token"
    },
    "summary": {
      "hu": "Valós idejű SSE token-olvasás Androidra, iOS-re és JVM-re.",
      "en": "Stream incremental SSE tokens into a Kotlin `Flow<String>` via Ktor.",
      "zh": "通过 Ktor 将实时 SSE Token 流转换为 Kotlin `Flow<String>`。"
    },
    "code": "fun streamCompletion(client: HttpClient, url: String, payload: String): Flow<String> = flow {\n  client.preparePost(url) { setBody(payload) }.execute { resp ->\n    val channel = resp.bodyAsChannel()\n    while (!channel.isClosedForRead) {\n      val line = channel.readUTF8Line() ?: break\n      if (line.startsWith(\"data: \")) emit(line.removePrefix(\"data: \"))\n    }\n  }\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "streaming",
            "v": "Ktor preparePost().execute"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `preparePost().execute` nem puffereli az egész választ — soronként streamel!",
          "en": "`preparePost().execute` streams chunks incrementally without buffering the whole response!",
          "zh": "`preparePost().execute` 逐行流式读取，无需缓冲整个响应！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "emitted",
            "v": "SSE data payload"
          }
        ],
        "out": [
          "Flow emitting live tokens to Compose"
        ],
        "explain": {
          "hu": "Ha a Compose képernyő bezárul, a `Flow` gyűjtése megszakad és a Ktor lezárja a socketet!",
          "en": "Closing the Compose screen cancels the `Flow` and closes the socket immediately!",
          "zh": "关闭 Compose 页面时自动取消 `Flow` 并立即关闭底层连接！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Egyetlen `Flow<String>` interfész mögé beteheted a Gemini, OpenAI, Anthropic és lokális LM Studio végpontokat is!",
      "en": "Abstract Gemini, OpenAI, Anthropic, and local LM Studio behind one `Flow<String>` interface!",
      "zh": "在统一的 `Flow<String>` 接口下灵活切换 Gemini、OpenAI、Anthropic 与本地 LM Studio！"
    },
    "quiz": {
      "q": {
        "hu": "Miért használunk `client.preparePost(...).execute { ... }`-ot sima `client.post(...)` helyett SSE streaminghez?",
        "en": "Why use `client.preparePost(...).execute { ... }` instead of `client.post(...)` for SSE streaming?",
        "zh": "在 SSE 流式场景中为何要用 `preparePost(...).execute` 而非普通 `post(...)`？"
      },
      "opts": [
        {
          "hu": "Mert soronként engedi olvasni a válaszfolyamot, nem várja meg a teljes válasz végét",
          "en": "It streams bytes line-by-line instead of buffering the entire response body in memory",
          "zh": "支持逐行流式读取，无需等整个响应结束才缓冲入内存"
        },
        {
          "hu": "Mert nem küld HTTP kérést",
          "en": "Skips HTTP",
          "zh": "不发 HTTP 请求"
        },
        {
          "hu": "Mert GET kérést küld",
          "en": "Sends GET",
          "zh": "改为 GET 请求"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Azonnali első-token (TTFT) élményt ad Androidon és KMP-n.",
        "en": "Delivers instant time-to-first-token on Android and KMP.",
        "zh": "在 Android 与 KMP 上带来即刻首 token 响应体验。"
      }
    }
  },
  {
    "id": "l42",
    "num": 42,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Compose Élő Streaming Chat ViewModel",
      "en": "Live Streaming Chat ViewModel in Compose",
      "zh": "Compose 实时流式聊天 ViewModel"
    },
    "summary": {
      "hu": "`StateFlow` frissítés és azonnali `stop()` megszakítás `Job`-bal.",
      "en": "Wire a streaming `Flow<String>` into `StateFlow` with instant `Job.cancel()` stop control.",
      "zh": "将流式 `Flow<String>` 接入 `StateFlow` 并支持通过 `Job.cancel()` 即刻停止。"
    },
    "code": "class ChatVM(private val llm: LlmService) : ViewModel() {\n  private val _reply = MutableStateFlow(\"\")\n  val reply: StateFlow<String> = _reply.asStateFlow()\n  private var job: Job? = null\n\n  fun ask(prompt: String) {\n    job?.cancel()\n    _reply.value = \"\"\n    job = viewModelScope.launch {\n      llm.stream(prompt).collect { chunk -> _reply.update { it + chunk } }\n    }\n  }\n  fun stop() { job?.cancel() }\n}",
    "steps": [
      {
        "line": 6,
        "state": [
          {
            "k": "previousJob",
            "v": "cancelled"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Új kérdés indításakor az előző folyamatban lévő generálás azonnal leáll.",
          "en": "Submitting a new prompt cleanly cancels any in-flight generation.",
          "zh": "发起新提问时立即取消上一次进行中的生成。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "_reply",
            "v": "+chunk"
          }
        ],
        "out": [
          "Compose Text updating incrementally at 120fps"
        ],
        "explain": {
          "hu": "A `stop()` gomb egyetlen `job?.cancel()` hívással védi a felhasználó kvótáját.",
          "en": "The Stop button cancels the network stream immediately via `job?.cancel()`.",
          "zh": "停止按钮通过 `job?.cancel()` 瞬间中止网络流。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Használd a `viewModelScope`-ot, így ha a képernyő végleg bezárul, a stream automatikusan megszakad.",
      "en": "`viewModelScope` guarantees streams terminate cleanly when the ViewModel clears.",
      "zh": "`viewModelScope` 确保 ViewModel 销毁时流式请求自动终止。"
    },
    "quiz": {
      "q": {
        "hu": "Miért tároljuk el a `private var job: Job?` referenciát a streaming ViewModelben?",
        "en": "Why keep a `private var job: Job?` handle in the streaming ViewModel?",
        "zh": "为何在流式 ViewModel 中保存 `private var job: Job?` 句柄？"
      },
      "opts": [
        {
          "hu": "Hogy a felhasználó a Stop gombbal vagy új kérdéssel azonnal megszakíthassa az aktív streamet",
          "en": "So the user can immediately cancel the active stream via Stop or a newer prompt",
          "zh": "让用户可通过停止按钮或发起新问题立即中断当前流"
        },
        {
          "hu": "Hogy örökre fusson",
          "en": "To run forever",
          "zh": "让它永远运行"
        },
        {
          "hu": "Mert kötelező XML-hez",
          "en": "Required by XML",
          "zh": "XML 必需"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Tiszta emberi kontroll minden AI generálás felett.",
        "en": "Gives users crisp, immediate control over AI generation.",
        "zh": "让用户始终牢牢掌控 AI 生成过程。"
      }
    }
  },
  {
    "id": "l43",
    "num": 43,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Strukturált JSON Kimenet `kotlinx.serialization`-nel",
      "en": "Strict Structured LLM Output in Kotlin",
      "zh": "用 kotlinx.serialization 校验结构化输出"
    },
    "summary": {
      "hu": "Típusbiztos kártya-adatok parszolása és séma-validálás.",
      "en": "Decode structured LLM JSON safely into `@Serializable` Kotlin models.",
      "zh": "将 LLM 结构化 JSON 安全解码为 `@Serializable` Kotlin 模型。"
    },
    "code": "@Serializable\ndata class AuditFinding(val severity: String, val file: String, val fix: String)\n\nfun parseFinding(rawJson: String): Result<AuditFinding> = runCatching {\n  Json { ignoreUnknownKeys = true }.decodeFromString<AuditFinding>(rawJson)\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "model",
            "v": "@Serializable AuditFinding"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A nem-null `String` mezők garantálják, hogy hiányzó kulcs esetén a dekóder hibát dob.",
          "en": "Non-null fields guarantee the decoder rejects incomplete LLM responses.",
          "zh": "非空字段确保解码器直接拦截不完整的 LLM 响应。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "result",
            "v": "Result.success(AuditFinding)"
          }
        ],
        "out": [
          "Parsed structured finding safely"
        ],
        "explain": {
          "hu": "Hibás JSON esetén az ágens visszakaphatja a pontos `SerializationException` üzenetet újrapróbálkozáshoz!",
          "en": "On malformed JSON, feed the `SerializationException` back to the LLM for structured self-repair!",
          "zh": "遇到畸形 JSON 时，将 `SerializationException` 回传给模型即可自动修复！"
        }
      }
    ],
    "agenticNote": {
      "hu": "A `Result<AuditFinding>` tökéletes alapköve az öngyógyító strukturált kimenetnek Kotlinban.",
      "en": "`Result<AuditFinding>` enables clean self-healing retries on malformed model JSON.",
      "zh": "`Result<AuditFinding>` 为畸形 JSON 自动重试奠定干净基础。"
    },
    "quiz": {
      "q": {
        "hu": "Mi történik, ha az LLM kihagyja a kötelező `fix` mezőt a fenti `AuditFinding` JSON-ből?",
        "en": "What happens if the LLM omits the required `fix` field from `AuditFinding` JSON?",
        "zh": "如果 LLM 遗漏了 `AuditFinding` 中的必填字段 `fix` 会发生什么？"
      },
      "opts": [
        {
          "hu": "`SerializationException` keletkezik, amit a `runCatching` `Result.failure`-ként ad vissza",
          "en": "`SerializationException` is caught cleanly as `Result.failure`",
          "zh": "抛出 `SerializationException` 并被 `runCatching` 封装为 `Result.failure`"
        },
        {
          "hu": "`null`-t ír a `val fix: String` mezőbe",
          "en": "Writes `null` into non-null `String`",
          "zh": "向非空 `String` 写入 `null`"
        },
        {
          "hu": "Üres oldalt jelenít meg",
          "en": "Renders blank screen",
          "zh": "渲染白屏"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `kotlinx.serialization` szigorúan őrzi a Kotlin null-biztonságát!",
        "en": "`kotlinx.serialization` strictly enforces Kotlin's null-safety!",
        "zh": "`kotlinx.serialization` 严格守护 Kotlin 空安全！"
      }
    }
  },
  {
    "id": "l44",
    "num": 44,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Generative UI Jetpack Compose `sealed interface`-szel",
      "en": "Generative UI with Compose & Sealed Models",
      "zh": "使用 Compose 与密封接口构建生成式 UI"
    },
    "summary": {
      "hu": "Típusos tool-kimenetek megjelenítése natív Material 3 kártyákként.",
      "en": "Render interactive Material 3 Compose widgets from sealed tool-output models.",
      "zh": "将密封工具输出模型直接渲染为交互式 Material 3 卡片。"
    },
    "code": "sealed interface ToolWidget {\n  data class Weather(val station: String, val tempC: Int?) : ToolWidget\n  data class BuildCheck(val green: Boolean, val testsPassed: Int) : ToolWidget\n}\n\n@Composable\nfun RenderToolWidget(widget: ToolWidget) = when (widget) {\n  is ToolWidget.Weather -> Text(\"${widget.station}: ${widget.tempC?.let { \"$it°C\" } ?: \"Offline\"}\")\n  is ToolWidget.BuildCheck -> Text(if (widget.green) \"PASS (${widget.testsPassed})\" else \"FAILED\")\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "hierarchy",
            "v": "sealed interface ToolWidget"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Csak az engedélyezett, előre megtervezett Material 3 kártyák jelenhetnek meg!",
          "en": "Only vetted, pre-built Material 3 widgets can ever render!",
          "zh": "仅允许渲染经过审核预构建的 Material 3 卡片！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "matched",
            "v": "Weather(\"Park\", -2)"
          }
        ],
        "out": [
          "Rendered Material 3 card: \"Park: -2°C\""
        ],
        "explain": {
          "hu": "A fordító garantálja, hogy minden új tool-kártya kapjon UI implementációt.",
          "en": "The compiler ensures every new tool type has a matching Compose widget.",
          "zh": "编译器确保每种新增工具类型都有对应的 Compose 视图实现。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Sealed `ToolWidget` + exhaustive `when` = 100%-ban típustiszta, biztonságos Generative UI Androidon és KMP-n!",
      "en": "Sealed `ToolWidget` + exhaustive `when` gives 100% type-safe Generative UI on Android & KMP!",
      "zh": "密封 `ToolWidget` 配穷尽 `when` 为 Android 与 KMP 带来 100% 类型安全的生成式 UI！"
    },
    "quiz": {
      "q": {
        "hu": "Miért biztonságosabb a `sealed interface ToolWidget` + `when` Generative UI minta, mint HTML/WebView befecskendezés?",
        "en": "Why is `sealed interface ToolWidget` + `when` safer than rendering raw LLM HTML in a WebView?",
        "zh": "为何 `sealed interface ToolWidget` 配合 `when` 比在 WebView 中渲染原始 LLM HTML 更安全？"
      },
      "opts": [
        {
          "hu": "Nincs XSS/script-injekció, 100% natív Material 3 teljesítmény és fordítási idejű teljesség",
          "en": "Zero XSS/script injection, native 120fps Material 3 rendering, and compile-time exhaustiveness",
          "zh": "零 XSS 注入风险、原生 120fps Material 3 渲染且具备编译期穷尽校验"
        },
        {
          "hu": "Mert a WebView nem támogatja a szöveget",
          "en": "WebView lacks text",
          "zh": "WebView 不支持文本"
        },
        {
          "hu": "Mert internet nélkül nem fut Compose",
          "en": "Compose needs Wi-Fi",
          "zh": "Compose 需要 Wi-Fi"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Natív teljesítmény + teljes biztonság egyetlen tiszta Kotlin mintában.",
        "en": "Native performance paired with airtight security.",
        "zh": "原生性能与严密安全兼得。"
      }
    }
  },
  {
    "id": "l45",
    "num": 45,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Capstone: Weather Report (`null` vs `0°C`)",
      "en": "Capstone: Weather Report (`null` vs `0°C`)",
      "zh": "综合实战：气象站报告（`null` 与 `0°C`）"
    },
    "summary": {
      "hu": "Idiomatikus Kotlin 2.1 szenzor-elemzés `Int?` segítségével — `0°C` sosem tévesztődik össze `null`-lal!",
      "en": "Idiomatic Kotlin 2.1 weather analyzer using `Int?`—preserving `0°C` cleanly over `null`!",
      "zh": "地道 Kotlin 2.1 `Int?` 气象分析器，绝不混淆 `0°C` 与离线 `null`！"
    },
    "code": "data class Station(val name: String, val tempC: Int?)\n\nfun warmestStation(stations: List<Station>): Station? {\n  var best: Station? = null\n  for (s in stations) {\n    val t = s.tempC ?: continue\n    if (best == null || t > best.tempC!!) {\n      best = s\n    }\n  }\n  return best\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "stations",
            "v": "Hill(-7), Park(-2), Lake(null)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `tempC: Int?` típus a Kotlin fordító szintjén különíti el a `0°C`-ot és a kikapcsolt `null`-t.",
          "en": "`tempC: Int?` separates real `0°C` from offline `null` at the type level.",
          "zh": "`tempC: Int?` 在类型层面严格区分真实 `0°C` 与离线 `null`。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "Lake.tempC",
            "v": "null"
          },
          {
            "k": "action",
            "v": "continue"
          }
        ],
        "out": [
          "Skipped Lake (null); 0°C passes cleanly!"
        ],
        "explain": {
          "hu": "Az Elvis `val t = s.tempC ?: continue` azonnal átugorja az offline szenzort — a `0` NEM esik ki!",
          "en": "Elvis `val t = s.tempC ?: continue` skips offline units while keeping `0°C`!",
          "zh": "Elvis 表达式 `val t = s.tempC ?: continue` 跳过离线站并保留 `0°C`！"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "best",
            "v": "Park (-2°C)"
          }
        ],
        "out": [
          "Warmest active station: Park (-2°C)"
        ],
        "explain": {
          "hu": "Fagyhullámban Park (−2°C) nyer; teljes áramszünetnél tisztán `null` tér vissza.",
          "en": "Park (−2°C) wins during a cold snap; total outage cleanly returns `null`.",
          "zh": "寒潮中 Park (−2°C) 胜出；全站离线时准确返回 `null`。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Megjegyzés: `stations.filter { it.tempC != null }.maxByOrNull { it.tempC!! }` vagy `val bestTemp = best?.tempC` még tisztább, `!!` nélkül!",
      "en": "Even cleaner without `!!`: store `var bestTemp = Int.MIN_VALUE` or `best?.tempC` alongside `best`!",
      "zh": "更干净的无 `!!` 写法：同时维护 `best` 与 `bestTemp` 或使用 `filter` + `maxByOrNull`！"
    },
    "quiz": {
      "q": {
        "hu": "Mit csinál a `val t = s.tempC ?: continue` sor Kotlinban, ha `s.tempC == 0`?",
        "en": "What does `val t = s.tempC ?: continue` do in Kotlin when `s.tempC == 0`?",
        "zh": "当 `s.tempC == 0` 时，Kotlin 中的 `val t = s.tempC ?: continue` 会怎样执行？"
      },
      "opts": [
        {
          "hu": "`t` értéke `0` lesz, és a ciklus normálisan folytatódik (nem ugrik el)",
          "en": "`t` becomes `0` and the loop continues normally without skipping",
          "zh": "`t` 赋值为 `0`，循环正常继续不会跳过"
        },
        {
          "hu": "Átugorja a `0`-t mert falsy",
          "en": "Skips `0` as falsy",
          "zh": "将 `0` 当作假值跳过"
        },
        {
          "hu": "Fordítási hiba",
          "en": "Compile error",
          "zh": "编译错误"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kotlinban a `?:` kizárólag `null` esetén lép életbe, így a `0°C` 100%-ban biztonságban van!",
        "en": "In Kotlin `?:` triggers strictly on `null`, keeping `0°C` 100% safe!",
        "zh": "Kotlin 中 `?:` 仅在 `null` 时触发，`0°C` 100% 安全！"
      }
    }
  },
  {
    "id": "l46",
    "num": 46,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "ReAct Ágens Ciklus Kotlin Coroutines-zal (`AgentRouter.kt`)",
      "en": "ReAct Agent Loop in Kotlin Coroutines",
      "zh": "用 Kotlin 协程构建 ReAct 智能体循环"
    },
    "summary": {
      "hu": "Lépéskorlátos, `withTimeoutOrNull`-lal védett Reason + Act motor.",
      "en": "Execute bounded multi-step tool loops with coroutines and strict deadlines.",
      "zh": "基于协程与严格超时上限运行有界多步 ReAct 循环。"
    },
    "code": "class AgentRouter(private val maxSteps: Int = 5) {\n  suspend fun run(goal: String): String {\n    val history = mutableListOf(goal)\n    repeat(maxSteps) { step ->\n      val next = decideNext(history)\n      if (next.isFinal) return next.answer\n      val obs = withTimeoutOrNull(5_000) { invokeAllowlistedTool(next.tool) } ?: \"timeout\"\n      history += \"Step ${step + 1}: $obs\"\n    }\n    return \"Reached maxSteps ($maxSteps)\"\n  }\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "maxSteps",
            "v": "5"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `repeat(maxSteps)` szigorúan korlátozza a lépések számát.",
          "en": "`repeat(maxSteps)` guarantees bounded agent execution.",
          "zh": "`repeat(maxSteps)` 严格限定智能体执行步数上限。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "deadline",
            "v": "5000ms"
          },
          {
            "k": "tool",
            "v": "allowlisted"
          }
        ],
        "out": [
          "ReAct loop completed safely in 2 steps"
        ],
        "explain": {
          "hu": "Minden tool hívás külön időkorlátot kap, hogy egy lassú végpont se akassza meg a ciklust.",
          "en": "Each tool invocation gets its own timeout budget.",
          "zh": "每次工具调用均享有独立超时预算，避免循环卡死。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Tedd az `AgentRouter`-t KMP `commonMain`-be, így ugyanaz a ReAct motor fut Androidon, iOS-en és Ktor szerveren!",
      "en": "Place `AgentRouter` in KMP `commonMain` to share one ReAct engine across Android, iOS, and Ktor!",
      "zh": "将 `AgentRouter` 放入 KMP `commonMain`，一套 ReAct 引擎通用于 Android、iOS 与 Ktor！"
    },
    "quiz": {
      "q": {
        "hu": "Miért kombináljuk a `repeat(maxSteps)` és a `withTimeoutOrNull(5_000)` védelmeket az `AgentRouter`-ben?",
        "en": "Why combine both `repeat(maxSteps)` and `withTimeoutOrNull(5_000)` in `AgentRouter`?",
        "zh": "为何在 `AgentRouter` 中同时结合 `repeat(maxSteps)` 与 `withTimeoutOrNull(5_000)`？"
      },
      "opts": [
        {
          "hu": "A lépéskorlát a végtelen ciklust, a timeout pedig az elakadt hálózati/tool-hívást akadályozza meg",
          "en": "Step limits stop infinite loops while timeouts stop individual hung tool calls",
          "zh": "步数上限防止无限循环，超时控制阻断单个挂起的工具调用"
        },
        {
          "hu": "Növeli a képfelbontást",
          "en": "Improves image quality",
          "zh": "提升画质"
        },
        {
          "hu": "Eltávolítja a korutinokat",
          "en": "Removes coroutines",
          "zh": "移除协程"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kettős biztosíték a kiszámítható késleltetéshez és költséghez.",
        "en": "Dual guardrails for predictable latency and spend.",
        "zh": "双重护栏保障可预测的延迟与成本。"
      }
    }
  },
  {
    "id": "l47",
    "num": 47,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "MCP Szerver Ktor-ral (JSON-RPC 2.0)",
      "en": "MCP Server with Ktor & kotlinx.serialization",
      "zh": "基于 Ktor 与 kotlinx.serialization 的 MCP 服务器"
    },
    "summary": {
      "hu": "Típusbiztos `tools/list` és `tools/call` végpont Ktor szerverben.",
      "en": "Serve JSON-RPC 2.0 MCP tools cleanly from a coroutine-native Ktor server.",
      "zh": "在协程原生 Ktor 服务器中优雅提供 JSON-RPC 2.0 MCP 工具。"
    },
    "code": "fun handleMcpRpc(id: Int, method: String, toolName: String?): String = when {\n  method == \"tools/list\" ->\n    \"\"\"{\"jsonrpc\":\"2.0\",\"id\":$id,\"result\":{\"tools\":[{\"name\":\"weather_desk\"}]}}\"\"\"\n  method == \"tools/call\" && toolName == \"weather_desk\" ->\n    \"\"\"{\"jsonrpc\":\"2.0\",\"id\":$id,\"result\":{\"content\":[{\"type\":\"text\",\"text\":\"Park: -2°C\"}]}}\"\"\"\n  else ->\n    \"\"\"{\"jsonrpc\":\"2.0\",\"id\":$id,\"error\":{\"code\":-32601,\"message\":\"Method not found\"}}\"\"\"\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "method",
            "v": "\"tools/list\""
          }
        ],
        "out": [
          "Listed MCP tool: weather_desk"
        ],
        "explain": {
          "hu": "Szabványos JSON-RPC 2.0 válasz Kotlin raw triple-quote stringgel.",
          "en": "Standard JSON-RPC 2.0 responses cleanly formatted in Kotlin.",
          "zh": "使用 Kotlin 原始字符串整洁构造标准 JSON-RPC 2.0 响应。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "toolName",
            "v": "\"weather_desk\""
          }
        ],
        "out": [
          "JSON-RPC result -> \"Park: -2°C\""
        ],
        "explain": {
          "hu": "Ktor `post(\"/api/mcp\")` route-ra kötve azonnal hívható bármely MCP kliensből.",
          "en": "Mounted at Ktor `post(\"/api/mcp\")` for instant IDE and agent integration.",
          "zh": "挂载到 Ktor `post(\"/api/mcp\")` 即可被各类 IDE 与智能体直接调用。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Vállalati JVM/Kotlin környezetben a Ktor MCP szerver közvetlenül hozzáfér a meglévő szolgáltatásokhoz és auth réteghez.",
      "en": "A Ktor MCP server plugs directly into existing JVM auth and enterprise services.",
      "zh": "在企业级 JVM/Kotlin 环境中，Ktor MCP 服务可直接复用现有鉴权与业务层。"
    },
    "quiz": {
      "q": {
        "hu": "Melyik két JSON-RPC metódust kell megvalósítania egy MCP tool-szervernek?",
        "en": "Which two JSON-RPC methods must an MCP tool server implement?",
        "zh": "MCP 工具服务器必须实现哪两个 JSON-RPC 方法？"
      },
      "opts": [
        {
          "hu": "`tools/list` és `tools/call`",
          "en": "`tools/list` and `tools/call`",
          "zh": "`tools/list` 与 `tools/call`"
        },
        {
          "hu": "`gradle/build` és `apk/sign`",
          "en": "`gradle/build` and `apk/sign`",
          "zh": "`gradle/build` 与 `apk/sign`"
        },
        {
          "hu": "`get/xml` és `post/xml`",
          "en": "`get/xml` and `post/xml`",
          "zh": "`get/xml` 与 `post/xml`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `tools/list` leírja az eszközöket, a `tools/call` pedig biztonságosan futtatja őket.",
        "en": "`tools/list` advertises tool schemas; `tools/call` invokes them safely.",
        "zh": "`tools/list` 公布工具模式，`tools/call` 安全执行调用。"
      }
    }
  },
  {
    "id": "l48",
    "num": 48,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Több-Ágenses Orchestráció `supervisorScope`-pal",
      "en": "Multi-Agent Orchestration with supervisorScope",
      "zh": "基于 supervisorScope 的多智能体编排"
    },
    "summary": {
      "hu": "Párhuzamos Compose, Coroutines és Biztonsági szakértő ágensek összehangolása.",
      "en": "Fan out specialist Kotlin reviewers concurrently with fault isolation.",
      "zh": "以故障隔离方式并行调度多个 Kotlin 专家审查智能体。"
    },
    "code": "suspend fun runMultiAgentReview(source: String): Map<String, String> = supervisorScope {\n  val roles = listOf(\"kotlin-nullsafety\", \"compose-perf\", \"play-compliance\")\n  roles.associateWith { role ->\n    async { runCatching { reviewSpecialist(role, source) }.getOrElse { \"unavailable\" } }\n  }.mapValues { (_, deferred) -> deferred.await() }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "specialists",
            "v": "3 concurrent Deferred tasks"
          }
        ],
        "out": [
          "Launched 3 Kotlin specialist reviewers"
        ],
        "explain": {
          "hu": "Három független ágens párhuzamosan vizsgálja a forráskódot.",
          "en": "Three specialists inspect the Kotlin source in parallel.",
          "zh": "三位专家并发审查 Kotlin 源码。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "merged",
            "v": "Map<role, finding>"
          }
        ],
        "out": [
          "Aggregated 3 fault-tolerant reports"
        ],
        "explain": {
          "hu": "Ha az egyik szolgáltató időtúllépést kap, a másik kettő jelentése sértetlenül megérkezik!",
          "en": "If one specialist times out, the other two reports still arrive intact!",
          "zh": "即使某一位专家超时，其余两份报告仍完整送达！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Küldd ki a részeredményeket `Channel` vagy `Flow` formájában, hogy a Compose UI kártyái egyenként felvillanjanak!",
      "en": "Emit partial results over a `Flow` so Compose cards populate as each specialist finishes!",
      "zh": "通过 `Flow` 逐个推送专家结果，让 Compose 卡片随完成即时点亮！"
    },
    "quiz": {
      "q": {
        "hu": "Miért használunk `supervisorScope`-ot párhuzamos multi-ágens auditnál?",
        "en": "Why wrap parallel multi-agent reviews inside `supervisorScope`?",
        "zh": "为何用 `supervisorScope` 包裹并行多智能体审查？"
      },
      "opts": [
        {
          "hu": "Egy al-ágens hibája nem szakítja meg a többi sikeresen futó al-ágenst",
          "en": "One failing sub-agent does not cancel the other healthy sub-agents",
          "zh": "单个子智能体异常不会中断其余正常运行的子智能体"
        },
        {
          "hu": "Lassítja a végrehajtást",
          "en": "Makes execution sequential",
          "zh": "变为串行执行"
        },
        {
          "hu": "Kikapcsolja a `Deferred`-et",
          "en": "Disables `Deferred`",
          "zh": "禁用 `Deferred`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Hibatűrő, gyors és felhasználóbarát több-ágenses architektúra.",
        "en": "Delivers resilient, fast multi-agent UX.",
        "zh": "打造高韧性、极速的多智能体交互体验。"
      }
    }
  },
  {
    "id": "l49",
    "num": 49,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Compiler-in-the-Loop Öngyógyítás (`./gradlew check test`)",
      "en": "Compiler-in-the-Loop Self-Healing",
      "zh": "编译器闭环自愈（`./gradlew check test`）"
    },
    "summary": {
      "hu": "Kotlin K2 fordító és JUnit/detekt hibák automatikus visszacsatolása.",
      "en": "Feed Kotlin K2 compiler and `./gradlew check test` diagnostics back into the agent loop.",
      "zh": "将 Kotlin K2 编译器与 `./gradlew check test` 诊断反馈至智能体修复闭环。"
    },
    "code": "suspend fun selfHealPatch(dir: java.io.File): Boolean {\n  repeat(3) { attempt ->\n    val res = runGradleCheck(dir)\n    if (res.exitCode == 0) return true\n    applyTargetedFix(res.stderr, attempt + 1)\n  }\n  return false\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "cmd",
            "v": "./gradlew check test"
          }
        ],
        "out": [
          "K2 compiler flagged unsafe smart cast on line 28"
        ],
        "explain": {
          "hu": "A Kotlin 2.1 K2 fordító pontos diagnosztikával jelzi a null- és típushibákat.",
          "en": "Kotlin 2.1 K2 emits crystal-clear nullability and type diagnostics.",
          "zh": "Kotlin 2.1 K2 编译器提供极其清晰的空安全与类型诊断。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "attempt",
            "v": "2"
          },
          {
            "k": "exitCode",
            "v": "0"
          }
        ],
        "out": [
          "PASS: ./gradlew check test green!"
        ],
        "explain": {
          "hu": "A `ProcessBuilder(\"./gradlew\", \"check\", \"test\")` shell nélkül, injekciómentesen fut!",
          "en": "`ProcessBuilder(\"./gradlew\", \"check\", \"test\")` avoids shell injection completely!",
          "zh": "使用 `ProcessBuilder` 参数列表调用，彻底消除 Shell 注入！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Kombináld a K2 fordítót `detekt`-tel és `ktlint`-tel a `./gradlew check` kapuban a tiszta ágens-PR-ekért!",
      "en": "Wire `detekt` and `ktlint` into `./gradlew check` so agent PRs match team style automatically!",
      "zh": "将 `detekt` 与 `ktlint` 接入 `./gradlew check`，让智能体 PR 自动符合团队规范！"
    },
    "quiz": {
      "q": {
        "hu": "Miért biztonságosabb a `ProcessBuilder(\"./gradlew\", \"check\", \"test\")`, mint a `sh -c` összefűzés?",
        "en": "Why is `ProcessBuilder(\"./gradlew\", \"check\", \"test\")` safer than `sh -c` string concatenation?",
        "zh": "为何 `ProcessBuilder` 参数列表比 `sh -c` 字符串拼接更安全？"
      },
      "opts": [
        {
          "hu": "Közvetlenül argumentum-tömbbel indítja a folyamatot, kizárva a shell parancs-injekciót",
          "en": "Passes an explicit argument array directly, blocking shell command injection",
          "zh": "直接传递显式参数数组，彻底阻断 Shell 命令注入"
        },
        {
          "hu": "Mert nem futtat teszteket",
          "en": "Skips tests",
          "zh": "跳过测试"
        },
        {
          "hu": "Mert csak Windows-on fut",
          "en": "Windows only",
          "zh": "仅限 Windows"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Alapvető biztonsági követelmény minden JVM/Kotlin ágens eszközben.",
        "en": "Mandatory security standard for every JVM/Kotlin agent tool.",
        "zh": "这是所有 JVM/Kotlin 智能体工具的必备安全标准。"
      }
    }
  },
  {
    "id": "l50",
    "num": 50,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Lokális Vektor RAG Kotlinban (`FloatArray`)",
      "en": "[PRO] Local Vector RAG in Kotlin (`FloatArray`)",
      "zh": "[PRO] Kotlin 本地 `FloatArray` 向量 RAG"
    },
    "summary": {
      "hu": "Kompakt `FloatArray` koszinusz-hasonlóság `Dispatchers.Default`-on, KMP-kompatibilisen.",
      "en": "Compute compact `FloatArray` cosine similarity on `Dispatchers.Default` across KMP.",
      "zh": "在 `Dispatchers.Default` 上对紧凑 `FloatArray` 执行跨平台余弦相似度检索。"
    },
    "code": "fun cosineSim(a: FloatArray, b: FloatArray): Float {\n  if (a.size != b.size || a.isEmpty()) return 0f\n  var dot = 0f; var na = 0f; var nb = 0f\n  for (i in a.indices) {\n    dot += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]\n  }\n  return if (na > 0f && nb > 0f) dot / (kotlin.math.sqrt(na) * kotlin.math.sqrt(nb)) else 0f\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "type",
            "v": "FloatArray (primitive, unboxed)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Kotlin `FloatArray` natív primitív `float[]`-re fordul — nulla boxing és minimális GC terhelés!",
          "en": "`FloatArray` compiles to unboxed primitive `float[]` with zero GC churn!",
          "zh": "`FloatArray` 编译为无装箱原生 `float[]`，零 GC 抖动！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "score",
            "v": "0.94f"
          },
          {
            "k": "citation",
            "v": "compose-state.md"
          }
        ],
        "out": [
          "Top grounded match: compose-state.md (0.94)"
        ],
        "explain": {
          "hu": "A `kotlin.math.sqrt` miatt 100%-ban működik KMP `commonMain`-ben (Android + iOS + JVM)!",
          "en": "Using `kotlin.math.sqrt` keeps it 100% portable in KMP `commonMain`!",
          "zh": "使用 `kotlin.math.sqrt` 使其在 KMP `commonMain` 100% 跨平台运行！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Futtasd a keresést `withContext(Dispatchers.Default)` blokkban, hogy a Compose UI 120fps maradjon!",
      "en": "Run `cosineSim` ranking inside `withContext(Dispatchers.Default)` to keep Compose at 120fps!",
      "zh": "将 `cosineSim` 排序放入 `withContext(Dispatchers.Default)`，保障 Compose 120fps 流畅！"
    },
    "quiz": {
      "q": {
        "hu": "Miért gyorsabb a `FloatArray` a `List<Float>`-nál vektor RAG számításokhoz JVM/Androidon?",
        "en": "Why is `FloatArray` faster than `List<Float>` for vector RAG math on JVM/Android?",
        "zh": "在 JVM/Android 上进行向量 RAG 计算时，为何 `FloatArray` 远快于 `List<Float>`？"
      },
      "opts": [
        {
          "hu": "Primitív `float[]` tömbként tárolódik boxing objektumok nélkül, így cache-barát és GC-mentes",
          "en": "It stores unboxed primitive `float[]` contiguously with zero boxing and minimal GC pressure",
          "zh": "以连续原生 `float[]` 存储，无装箱对象，缓存友好且极低 GC 压力"
        },
        {
          "hu": "Mert aszinkron",
          "en": "Because it is async",
          "zh": "因为它是异步的"
        },
        {
          "hu": "Mert kevesebb tizedesjegyet tud",
          "en": "Lower precision",
          "zh": "精度更低"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Hatalmas különbség több tízezer embedding vektor átvizsgálásakor.",
        "en": "Huge win when scanning tens of thousands of embeddings on mobile.",
        "zh": "在移动端扫描数万条向量时性能优势极其显著。"
      }
    }
  },
  {
    "id": "l51",
    "num": 51,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Sandboxed Tool Végrehajtás (`Path.toRealPath`)",
      "en": "[PRO] Sandboxed Tool Execution in Kotlin",
      "zh": "[PRO] Kotlin 沙箱化工具执行"
    },
    "summary": {
      "hu": "Útvonal-kanonizálás, szimlink-védelem és engedélylistás parancsok JVM-en.",
      "en": "Block path traversal and symlink escapes cleanly using `java.nio.file.Path`.",
      "zh": "使用 `java.nio.file.Path` 彻底阻断路径穿越与符号链接逃逸。"
    },
    "code": "import java.nio.file.Path\n\nfun assertSafeWorkspacePath(root: Path, rel: String): Path {\n  val base = root.toAbsolutePath().normalize()\n  val target = base.resolve(rel).normalize()\n  require(target.startsWith(base) && target != base) { \"Sandbox violation: $rel\" }\n  return target\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "rel",
            "v": "../../local.properties"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Path.startsWith(base)` szegmens-alapon hasonlít (nem nyers string-prefixszel!), így `/app-secret` sosem téveszti meg!",
          "en": "`Path.startsWith(base)` compares path segments (not raw strings!), defeating `/app-secret` tricks!",
          "zh": "`Path.startsWith(base)` 按路径段比较（而非字符串前缀），天然防御 `/app-secret` 绕过！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "blocked",
            "v": "IllegalArgumentException"
          }
        ],
        "out": [
          "BLOCKED: Sandbox violation ../../local.properties"
        ],
        "explain": {
          "hu": "Létező fájloknál használd a `.toRealPath()`-t is a szimbolikus linkek feloldásához!",
          "en": "Call `.toRealPath()` on existing files to defeat symlink escapes too!",
          "zh": "对已存在文件同时调用 `.toRealPath()` 以防御符号链接逃逸！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Minden Kotlin MCP fájlolvasó/író eszköz első sora legyen `assertSafeWorkspacePath`!",
      "en": "Make `assertSafeWorkspacePath` the mandatory first line of every Kotlin MCP file tool!",
      "zh": "将 `assertSafeWorkspacePath` 作为所有 Kotlin MCP 文件工具的强制第一行！"
    },
    "quiz": {
      "q": {
        "hu": "Miért jobb a `java.nio.file.Path.startsWith(base)` a `String.startsWith(...)`-nál útvonal-ellenőrzésre?",
        "en": "Why is `java.nio.file.Path.startsWith(base)` safer than `String.startsWith(...)`?",
        "zh": "为何路径校验中 `java.nio.file.Path.startsWith(base)` 比 `String.startsWith(...)` 更安全？"
      },
      "opts": [
        {
          "hu": "Mert teljes könyvtár-szegmenseket hasonlít, így `/srv/app-secret` nem illeszkedik `/srv/app`-ra",
          "en": "It compares whole path components so `/srv/app-secret` never matches `/srv/app`",
          "zh": "它按完整路径组件比较，`/srv/app-secret` 绝不会误匹配 `/srv/app`"
        },
        {
          "hu": "Mert kikapcsolja a fájlrendszert",
          "en": "Disables filesystem",
          "zh": "禁用文件系统"
        },
        {
          "hu": "Mert kisbetűsíti a fájlt",
          "en": "Lowercases filenames",
          "zh": "将文件名转为小写"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `java.nio.file.Path` API elkerüli a legklasszikusabb path-sandbox hibát.",
        "en": "`java.nio.file.Path` prevents classic sibling-prefix sandbox bugs cleanly.",
        "zh": "`java.nio.file.Path` 优雅地规避了经典的兄弟前缀沙箱漏洞。"
      }
    }
  },
  {
    "id": "l52",
    "num": 52,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] KMP Shared AI Core (Android + iOS + JVM)",
      "en": "[PRO] KMP Shared AI Core Across Mobile & Server",
      "zh": "[PRO] KMP 跨端共享 AI 核心引擎"
    },
    "summary": {
      "hu": "Egyetlen `commonMain` modul: `AgentRouter`, `cosineSim`, Ktor SSE és Weather Capstone.",
      "en": "Ship one shared `commonMain` AI engine powering Android Compose, iOS SwiftUI, and Ktor.",
      "zh": "以单一 `commonMain` AI 引擎同时驱动 Android Compose、iOS SwiftUI 与 Ktor。"
    },
    "code": "// shared/commonMain/AgentCore.kt\nclass SharedAcademyEngine(private val client: HttpClient) {\n  fun warmest(stations: List<Station>): Station? =\n    stations.filter { it.tempC != null }.maxByOrNull { it.tempC ?: Int.MIN_VALUE }\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "targets",
            "v": "Android · iOS · JVM · Wasm"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egyetlen Kotlin modul fordítható Android AAR, iOS XCFramework és JVM JAR formátumba!",
          "en": "One Kotlin module compiles to Android AAR, iOS XCFramework, and JVM JAR!",
          "zh": "单一 Kotlin 模块可同时编译为 Android AAR、iOS XCFramework 与 JVM JAR！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "shared",
            "v": "0 duplicated business logic"
          }
        ],
        "out": [
          "Shared Weather & RAG logic verified across targets"
        ],
        "explain": {
          "hu": "Így a `0°C` vs `null` üzleti szabály minden platformon bitre azonosan működik!",
          "en": "Guarantees identical `0°C` vs `null` rules across every single client!",
          "zh": "确保 `0°C` 与 `null` 的核心业务规则在全平台完全一致！"
        }
      }
    ],
    "agenticNote": {
      "hu": "KMP csökkenti felére a mobil AI karbantartási költséget: a ReAct, RAG és MCP kliens csak egyszer készül el!",
      "en": "KMP cuts mobile AI maintenance in half: write ReAct, RAG, and MCP clients once!",
      "zh": "KMP 将移动端 AI 维护成本减半：ReAct、RAG 与 MCP 客户端只需编写一次！"
    },
    "quiz": {
      "q": {
        "hu": "Mely komponensek ideálisak a KMP `commonMain` megosztott rétegbe?",
        "en": "Which layers belong in KMP's shared `commonMain` module?",
        "zh": "哪些模块最适合放入 KMP 共享的 `commonMain` 层？"
      },
      "opts": [
        {
          "hu": "Domain modellek, ReAct router, Ktor hálózat, `kotlinx.serialization` és `FloatArray` RAG",
          "en": "Domain models, ReAct router, Ktor networking, `kotlinx.serialization`, and `FloatArray` RAG",
          "zh": "领域模型、ReAct 路由器、Ktor 网络、`kotlinx.serialization` 与 `FloatArray` RAG"
        },
        {
          "hu": "Platform-specifikus XML/SwiftUI fájlok",
          "en": "Platform-specific XML/Storyboard files",
          "zh": "平台专属 XML/Storyboard 文件"
        },
        {
          "hu": "APK aláíró kulcsok",
          "en": "APK signing keys",
          "zh": "APK 签名密钥"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A tiszta Kotlin üzleti logika 100%-ban megosztható nulla kompromisszummal.",
        "en": "Pure Kotlin domain and AI logic shares 100% cleanly across platforms.",
        "zh": "纯 Kotlin 领域与 AI 逻辑可零妥协 100% 跨平台复用。"
      }
    }
  },
  {
    "id": "l53",
    "num": 53,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Ktor Stripe Webhook + HMAC-SHA256 Ellenőrzés",
      "en": "[PRO] Ktor Stripe Webhook & HMAC Verification",
      "zh": "[PRO] Ktor Stripe Webhook 与 HMAC 验签"
    },
    "summary": {
      "hu": "Konstans idejű aláírás-ellenőrzés (`MessageDigest.isEqual`) Ktor végpontban.",
      "en": "Verify Stripe HMAC-SHA256 signatures using constant-time comparison in Ktor.",
      "zh": "在 Ktor 中使用恒定时间比较校验 Stripe HMAC-SHA256 签名。"
    },
    "code": "import javax.crypto.Mac\nimport javax.crypto.spec.SecretKeySpec\nimport java.security.MessageDigest\n\nfun verifyHmacSha256(payload: ByteArray, secret: String, expected: ByteArray): Boolean {\n  val mac = Mac.getInstance(\"HmacSHA256\")\n  mac.init(SecretKeySpec(secret.toByteArray(Charsets.UTF_8), \"HmacSHA256\"))\n  return MessageDigest.isEqual(mac.doFinal(payload), expected)\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "algo",
            "v": "HmacSHA256"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Ktor `call.receiveText()` / `receive<ByteArray>()` adja a nyers payloadot a hash-hez.",
          "en": "Ktor's `receive<ByteArray>()` supplies exact raw bytes for HMAC calculation.",
          "zh": "Ktor 的 `receive<ByteArray>()` 提供用于 HMAC 计算的原始字节流。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "timingSafe",
            "v": "MessageDigest.isEqual"
          }
        ],
        "out": [
          "Constant-time HMAC verification passed"
        ],
        "explain": {
          "hu": "A `MessageDigest.isEqual` védi a szervert az időzítés-alapú (timing) támadások ellen!",
          "en": "`MessageDigest.isEqual` protects against cryptographic timing attacks!",
          "zh": "`MessageDigest.isEqual` 可有效抵御密码学计时侧信道攻击！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Webes előfizetéshez Ktor + Stripe HMAC, Android Play Store feloldáshoz Google Play Billing + backend verifikáció!",
      "en": "Use Ktor + Stripe HMAC for web billing and Google Play Billing + backend checks on Android.",
      "zh": "Web 端计费用 Ktor + Stripe HMAC，Android 端用 Google Play Billing 加后端验签。"
    },
    "quiz": {
      "q": {
        "hu": "Miért használunk `MessageDigest.isEqual(a, b)`-t sima `a.contentEquals(b)` helyett HMAC aláírásnál?",
        "en": "Why use `MessageDigest.isEqual(a, b)` instead of `a.contentEquals(b)` for HMAC verification?",
        "zh": "校验 HMAC 签名时为何使用 `MessageDigest.isEqual(a, b)` 而非 `a.contentEquals(b)`？"
      },
      "opts": [
        {
          "hu": "Mert konstans időben fut, így megakadályozza a timing side-channel támadásokat",
          "en": "It runs in constant time, preventing cryptographic timing side-channel attacks",
          "zh": "它以恒定时间运行，防止密码学计时侧信道攻击"
        },
        {
          "hu": "Mert rövidebb",
          "en": "Because it is shorter",
          "zh": "因为写法更短"
        },
        {
          "hu": "Mert figyelmen kívül hagyja a bájtokat",
          "en": "Ignores bytes",
          "zh": "忽略字节内容"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Alapvető kriptográfiai alapszabály minden webhook végponton.",
        "en": "Standard cryptographic best practice for every webhook handler.",
        "zh": "这是所有 Webhook 处理器的基础密码学安全准则。"
      }
    }
  },
  {
    "id": "l54",
    "num": 54,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Capstone: Autonóm Kotlin & Android Repo Auditor",
      "en": "[PRO] Capstone: Autonomous Kotlin Repo Auditor",
      "zh": "[PRO] 终极实战：自治 Kotlin 代码库审计器"
    },
    "summary": {
      "hu": "Sandboxed Ktor MCP + `supervisorScope` + `./gradlew check test` + Compose Live UI.",
      "en": "Unify Path sandboxing, `supervisorScope` specialists, `./gradlew check test`, and Compose UI.",
      "zh": "融合路径沙箱、`supervisorScope` 并发专家、`./gradlew check test` 与 Compose 实时看板。"
    },
    "code": "suspend fun auditKotlinRepo(root: Path, relDir: String): AuditSummary = supervisorScope {\n  val safeDir = assertSafeWorkspacePath(root, relDir)\n  val reviews = async { runMultiAgentReview(readKtSources(safeDir)) }\n  val gradle = async { runGradleCheck(safeDir.toFile()) }\n  AuditSummary(dir = relDir, green = gradle.await().exitCode == 0, findings = reviews.await())\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "sandbox",
            "v": "Path.startsWith verified"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A szegmens-alapú `assertSafeWorkspacePath` biztonságosan bezárja az auditot.",
          "en": "Segment-based `assertSafeWorkspacePath` locks the auditor inside the workspace.",
          "zh": "按路径段校验的 `assertSafeWorkspacePath` 将审计锁定在工作区内。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "parallel",
            "v": "AI specialists + ./gradlew check test"
          }
        ],
        "out": [
          "Gradle K2 compiler + JUnit + specialist reviews running"
        ],
        "explain": {
          "hu": "A determinisztikus Gradle ellenőrzés és az AI elemzés párhuzamosan fut a felezett válaszidőért!",
          "en": "Deterministic Gradle verification and AI review run concurrently to halve latency!",
          "zh": "确定性 Gradle 校验与 AI 审查并发运行，端到端延迟减半！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "green",
            "v": "true"
          }
        ],
        "out": [
          "Autonomous Kotlin Repo Audit complete!"
        ],
        "explain": {
          "hu": "Gratulálunk! Készen állsz Kotlin 2.1, Jetpack Compose, KMP, Ktor és MCP produkciós rendszerek építésére!",
          "en": "Congratulations! You are ready to ship production Kotlin 2.1, Compose, KMP & MCP systems!",
          "zh": "恭喜通关！你已掌握生产级 Kotlin 2.1、Jetpack Compose、KMP 与 MCP 智能体工程！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Ez a záró projekt egyesíti a Kotlin null-safety, coroutines, `supervisorScope`, Path sandbox és `./gradlew check test` pilléreket.",
      "en": "This capstone unites Kotlin null-safety, coroutines, `supervisorScope`, Path sandboxing, and `./gradlew check test`.",
      "zh": "该终极实战全面融合了 Kotlin 空安全、协程、`supervisorScope`、路径沙箱与 `./gradlew check test`。"
    },
    "quiz": {
      "q": {
        "hu": "Miért gyorsabb az `auditKotlinRepo` fenti megvalósítása?",
        "en": "Why is the `auditKotlinRepo` implementation above faster than sequential execution?",
        "zh": "为何上述 `auditKotlinRepo` 实现比顺序执行更快？"
      },
      "opts": [
        {
          "hu": "Mert `async`-kel párhuzamosan futtatja az AI szakértőket és a `./gradlew check test` ellenőrzést",
          "en": "It runs AI specialist reviews and `./gradlew check test` concurrently via `async`",
          "zh": "通过 `async` 并行执行 AI 专家审查与 `./gradlew check test` 校验"
        },
        {
          "hu": "Mert kihagyja a teszteket",
          "en": "It skips tests",
          "zh": "跳过了测试"
        },
        {
          "hu": "Mert nem ellenőrzi az útvonalat",
          "en": "Skips path checks",
          "zh": "跳过路径检查"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Strukturált konkurencia + determinisztikus fordító-kapu = modern ágens mérnökség!",
        "en": "Structured concurrency + deterministic compiler gate = modern agentic engineering!",
        "zh": "结构化并发加上确定性编译器门禁，成就现代智能体工程！"
      }
    }
  }
];
window.ACADEMY_LESSONS = [...window.ACADEMY_LESSONS_PART1, ...window.ACADEMY_LESSONS_PART2];
