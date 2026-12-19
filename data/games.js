window.ACADEMY_GAMES = {
  "builder": [
    {
      "title": {
        "hu": "Kotlin Weather Desk `?: continue`",
        "en": "Order Kotlin Weather Desk Guard",
        "zh": "排列 Kotlin 气象站空值守卫"
      },
      "correctLines": [
        "var best: Station? = null",
        "for (s in stations) {",
        "  val t = s.tempC ?: continue",
        "  if (best == null || t > (best.tempC ?: Int.MIN_VALUE)) best = s",
        "}"
      ],
      "scrambledOrder": [
        2,
        0,
        4,
        1,
        3
      ],
      "hint": {
        "hu": "Inicializáld `best = null`-ra, majd a ciklusban `?: continue` ugorja át az offline állomást!",
        "en": "Init `best = null`, then skip offline `null` via `?: continue` first.",
        "zh": "先设 `best = null`，再在循环开头用 `?: continue` 跳过离线站。"
      }
    },
    {
      "title": {
        "hu": "Szálbiztos `Mutex.withLock` Bucket",
        "en": "Build a Coroutine `Mutex` Guard",
        "zh": "拼装协程 `Mutex` 并发守卫"
      },
      "correctLines": [
        "suspend fun trySpend(n: Int, limit: Int): Boolean =",
        "  mutex.withLock {",
        "    if (used + n > limit) return false",
        "    used += n",
        "    true",
        "  }"
      ],
      "scrambledOrder": [
        2,
        0,
        4,
        1,
        3,
        5
      ],
      "hint": {
        "hu": "Zárd a limit-ellenőrzést és a növelést egyetlen `mutex.withLock` blokkba!",
        "en": "Wrap both the limit check and increment inside one `mutex.withLock`.",
        "zh": "将上限校验与累加放入同一个 `mutex.withLock` 临界区。"
      }
    },
    {
      "title": {
        "hu": "Szegmens-biztos `assertSafeWorkspacePath`",
        "en": "Order `assertSafeWorkspacePath`",
        "zh": "排列路径段沙箱校验逻辑"
      },
      "correctLines": [
        "fun assertSafeWorkspacePath(root: Path, rel: String): Path {",
        "  val base = root.toAbsolutePath().normalize()",
        "  val target = base.resolve(rel).normalize()",
        "  require(target.startsWith(base) && target != base)",
        "  return target",
        "}"
      ],
      "scrambledOrder": [
        3,
        0,
        2,
        1,
        5,
        4
      ],
      "hint": {
        "hu": "Normalizáld `base`-t és `target`-et, majd ellenőrizd `target.startsWith(base)`-t!",
        "en": "Normalize `base` and `target`, then call `require(target.startsWith(base))`.",
        "zh": "先规范化 `base` 与 `target`，再用 `require(target.startsWith(base))` 校验。"
      }
    },
    {
      "title": {
        "hu": "Konstans idejű Stripe HMAC",
        "en": "Constant-Time Stripe HMAC in Kotlin",
        "zh": "Kotlin 恒定时间 Stripe HMAC 验签"
      },
      "correctLines": [
        "fun verifyHmac(payload: ByteArray, secret: String, expected: ByteArray): Boolean {",
        "  val mac = Mac.getInstance(\"HmacSHA256\")",
        "  mac.init(SecretKeySpec(secret.toByteArray(), \"HmacSHA256\"))",
        "  return MessageDigest.isEqual(mac.doFinal(payload), expected)",
        "}"
      ],
      "scrambledOrder": [
        2,
        0,
        4,
        1,
        3
      ],
      "hint": {
        "hu": "Inicializáld a `Mac`-et `SecretKeySpec`-kel, majd hasonlítsd össze `MessageDigest.isEqual`-lel!",
        "en": "Init `Mac` with `SecretKeySpec`, then compare using `MessageDigest.isEqual`.",
        "zh": "用 `SecretKeySpec` 初始化 `Mac`，再用 `MessageDigest.isEqual` 比较。"
      }
    }
  ],
  "predict": [
    {
      "title": {
        "hu": "Kotlin Elvis `?:` és `0°C`",
        "en": "Elvis `?:` with Exact `0°C`",
        "zh": "Elvis 运算符 `?:` 面对 `0°C`"
      },
      "prompt": {
        "hu": "Mit ír ki a kód?",
        "en": "What does this snippet print?",
        "zh": "这段代码会输出什么？"
      },
      "code": "val temp: Int? = 0\nprintln(temp?.let { \"$it°C\" } ?: \"Offline\")",
      "options": [
        "0°C",
        "Offline",
        "null"
      ],
      "answer": 0,
      "explain": {
        "hu": "Kotlinban a `0` nem `null`, így az Elvis ág nem fut le!",
        "en": "In Kotlin `0` is non-null, so `?.let` runs cleanly!",
        "zh": "Kotlin 中 `0` 不是 `null`，因此 `?.let` 正常执行！"
      }
    },
    {
      "title": {
        "hu": "`filterNotNull` fagyhullámban",
        "en": "`filterNotNull` Cold Snap",
        "zh": "寒潮中的 `filterNotNull`"
      },
      "prompt": {
        "hu": "Mi lesz `warmest` értéke?",
        "en": "What is `warmest`?",
        "zh": "`warmest` 的值是什么？"
      },
      "code": "val warmest = listOf(-7, -2, null).filterNotNull().maxOrNull()",
      "options": [
        "-2",
        "0",
        "null"
      ],
      "answer": 0,
      "explain": {
        "hu": "A `null` kiszűrésre kerül, −2 > −7.",
        "en": "`null` is removed and −2 beats −7.",
        "zh": "剔除 `null` 后 −2 高于 −7。"
      }
    },
    {
      "title": {
        "hu": "`runTest` virtuális idő",
        "en": "Coroutines Virtual Time",
        "zh": "协程测试虚拟时间"
      },
      "prompt": {
        "hu": "Mennyi valós idő alatt fut le ez a teszt?",
        "en": "Roughly how long does this test take in wall-clock time?",
        "zh": "该测试大约耗时多少真实时间？"
      },
      "code": "@Test fun t() = runTest { delay(60_000); assertTrue(true) }",
      "options": [
        "Néhány milliszekundum (<50ms)",
        "Pontosan 60 másodperc",
        "Végtelen ideig"
      ],
      "answer": 0,
      "explain": {
        "hu": "A `runTest` virtuális órája azonnal átugorja a 60 másodperces `delay`-t.",
        "en": "`runTest` skips virtual delays instantaneously.",
        "zh": "`runTest` 的虚拟时钟直接跳过 60 秒空闲等待。"
      }
    },
    {
      "title": {
        "hu": "`data class` `.copy()`",
        "en": "Immutable `data class` Copy",
        "zh": "不可变 `data class` 拷贝"
      },
      "prompt": {
        "hu": "Mi lesz `a.loading` értéke a végén?",
        "en": "What is `a.loading` at the end?",
        "zh": "最后 `a.loading` 的值是什么？"
      },
      "code": "val a = UiState(loading = false)\nval b = a.copy(loading = true)",
      "options": [
        "false",
        "true",
        "Compile error"
      ],
      "answer": 0,
      "explain": {
        "hu": "A `.copy()` új immutábilis objektumot készít `a` módosítása nélkül.",
        "en": "`.copy()` creates a new instance without mutating `a`.",
        "zh": "`.copy()` 返回新对象，原对象 `a` 保持不变。"
      }
    }
  ],
  "arena": [
    {
      "title": {
        "hu": "Android Életciklus-tudatos Flow",
        "en": "Lifecycle-Aware Compose Collection",
        "zh": "生命周期感知的 Compose 流收集"
      },
      "prompt": {
        "hu": "Melyik függvény állítja le automatikusan a `StateFlow` gyűjtését, ha az app háttérbe kerül?",
        "en": "Which helper pauses `StateFlow` collection automatically when the Android app backgrounds?",
        "zh": "哪个函数在 Android 应用进入后台时自动暂停 `StateFlow` 收集？"
      },
      "options": [
        "`collectAsStateWithLifecycle()`",
        "`GlobalScope.launch`",
        "`Thread.sleep()`"
      ],
      "answer": 0,
      "explain": {
        "hu": "Jelentősen kíméli az akkumulátort és megakadályozza a háttér-pazarlást.",
        "en": "Saves battery and prevents wasted background collection.",
        "zh": "显著省电并避免后台无效数据收集。"
      }
    },
    {
      "title": {
        "hu": "Coroutines `CancellationException`",
        "en": "Structured Cancellation Rule",
        "zh": "结构化取消铁律"
      },
      "prompt": {
        "hu": "Mit tegyél, ha `catch (e: Exception)` elkap egy `CancellationException`-t coroutine-ban?",
        "en": "What must you do if `catch (e: Exception)` catches a `CancellationException` inside a coroutine?",
        "zh": "在协程中 `catch (e: Exception)` 捕获到 `CancellationException` 时必须怎么做？"
      },
      "options": [
        "Mindig dobd újra (`throw e`), hogy a megszakítás továbbterjedjen",
        "Always rethrow it (`throw e`) so cancellation propagates",
        "必须重新抛出（`throw e`），确保取消信号正常传播"
      ],
      "answer": 0,
      "explain": {
        "hu": "A `CancellationException` elnyelése tönkreteszi a `withTimeout` és `viewModelScope` leállítását.",
        "en": "Swallowing it breaks `withTimeout` and `viewModelScope` cancellation.",
        "zh": "吞掉它会导致 `withTimeout` 与 `viewModelScope` 无法正常取消。"
      }
    },
    {
      "title": {
        "hu": "Elforgatás-álló Compose Állapot",
        "en": "Surviving Screen Rotation",
        "zh": "跨屏幕旋转保留状态"
      },
      "prompt": {
        "hu": "Melyik őrzi meg a beírt prompt szöveget telefon-elforgatás után is?",
        "en": "Which keeps a typed prompt intact across phone screen rotation?",
        "zh": "哪个能在手机旋转屏幕后依然保留已输入的提示词？"
      },
      "options": [
        "`rememberSaveable { mutableStateOf(\"\") }`",
        "`remember { mutableStateOf(\"\") }`",
        "`var x = \"\"`"
      ],
      "answer": 0,
      "explain": {
        "hu": "A `rememberSaveable` menti az állapotot az Android `Bundle`-be.",
        "en": "`rememberSaveable` persists state across Activity recreation.",
        "zh": "`rememberSaveable` 在 Activity 重建时通过 `Bundle` 保留状态。"
      }
    },
    {
      "title": {
        "hu": "Primitív Vektor Tömb",
        "en": "Zero-Boxing Vector Array",
        "zh": "零装箱向量数组"
      },
      "prompt": {
        "hu": "Melyik Kotlin típus kerüli el a `Float` boxingot RAG koszinusz-keresésnél?",
        "en": "Which Kotlin type avoids `Float` boxing during vector RAG math?",
        "zh": "哪种 Kotlin 类型在向量 RAG 运算中可避免 `Float` 装箱？"
      },
      "options": [
        "`FloatArray`",
        "`List<Float>`",
        "`Array<Any>`"
      ],
      "answer": 0,
      "explain": {
        "hu": "A `FloatArray` közvetlenül natív `float[]`-re fordul.",
        "en": "`FloatArray` compiles straight to primitive `float[]`.",
        "zh": "`FloatArray` 直接编译为原生 `float[]`。"
      }
    }
  ],
  "agentRouter": [
    {
      "title": {
        "hu": "Android + iOS Közös AI Logika",
        "en": "Shared Mobile AI Logic",
        "zh": "Android 与 iOS 共享 AI 引擎"
      },
      "scenario": {
        "hu": "Ugyanazt a ReAct routert, Ktor SSE klienst és RAG rangsorolót akarod futtatni Androidon és iOS-en.",
        "en": "You want one ReAct router, Ktor SSE client, and RAG ranker across Android and iOS.",
        "zh": "希望在 Android 与 iOS 上共用同一套 ReAct 路由器、Ktor SSE 客户端与 RAG 排序器。"
      },
      "options": [
        {
          "hu": "Kotlin Multiplatform `commonMain` + Ktor + `kotlinx.serialization`",
          "en": "Kotlin Multiplatform `commonMain` + Ktor + `kotlinx.serialization`",
          "zh": "Kotlin Multiplatform `commonMain` + Ktor + `kotlinx.serialization`"
        },
        {
          "hu": "Két külön kézzel szinkronizált Java és Obj-C kódbázis",
          "en": "Manually duplicated Java and Obj-C codebases",
          "zh": "手动维护两套重复的 Java 与 Obj-C 代码"
        },
        {
          "hu": "Csak szerveroldali WebView",
          "en": "Server-only WebView",
          "zh": "纯服务端 WebView"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A KMP `commonMain` 100%-ban megosztja az üzleti és ágens réteget natív UI mellett.",
        "en": "KMP `commonMain` shares 100% of domain/AI logic under native UIs.",
        "zh": "KMP `commonMain` 在保留原生界面的同时 100% 共享领域与 AI 逻辑。"
      }
    },
    {
      "title": {
        "hu": "Nehéz Offline RAG Indexelés Androidon",
        "en": "Heavy Offline RAG Indexing on Android",
        "zh": "Android 重型离线 RAG 建索引"
      },
      "scenario": {
        "hu": "500 PDF fájlt kell háttérben indexelni akkor is, ha a felhasználó elhagyja az appot.",
        "en": "500 PDFs must be indexed reliably even if the user closes the app.",
        "zh": "即使用户退出应用，也必须在后台可靠索引 500 份 PDF。"
      },
      "options": [
        {
          "hu": "`WorkManager` `CoroutineWorker` + `Dispatchers.Default` + Room",
          "en": "`WorkManager` `CoroutineWorker` + `Dispatchers.Default` + Room",
          "zh": "`WorkManager` `CoroutineWorker` + `Dispatchers.Default` + Room"
        },
        {
          "hu": "`viewModelScope` a fő szálon",
          "en": "`viewModelScope` on Main thread",
          "zh": "主线程上的 `viewModelScope`"
        },
        {
          "hu": "`GlobalScope.launch`",
          "en": "`GlobalScope.launch`",
          "zh": "`GlobalScope.launch`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `WorkManager` túléli az app bezárását és újraindítását is.",
        "en": "`WorkManager` survives app exit and reboots with battery constraints.",
        "zh": "`WorkManager` 在应用关闭和重启后仍保证执行并遵循电量约束。"
      }
    },
    {
      "title": {
        "hu": "Hibatűrő Multi-Ágens Ktor Végpont",
        "en": "Fault-Tolerant Multi-Agent Ktor Route",
        "zh": "高容错多智能体 Ktor 路由"
      },
      "scenario": {
        "hu": "3 szakértő ágens fut párhuzamosan; ha az egyik lassú/hibás, a másik kettő eredménye mégis kell.",
        "en": "3 specialist agents run concurrently; if one fails, the other two results are still required.",
        "zh": "3 个专家智能体并发运行，若其中一个出错，其余两份结果仍需返回。"
      },
      "options": [
        {
          "hu": "`supervisorScope` + `withTimeoutOrNull` + `runCatching` (CancellationException újra-dobással)",
          "en": "`supervisorScope` + `withTimeoutOrNull` + `runCatching` (rethrowing CancellationException)",
          "zh": "`supervisorScope` + `withTimeoutOrNull` + `runCatching`（重抛 CancellationException）"
        },
        {
          "hu": "Sima `coroutineScope` hibakezelés nélkül",
          "en": "Bare `coroutineScope` with no error isolation",
          "zh": "无错误隔离的裸 `coroutineScope`"
        },
        {
          "hu": "`Thread.sleep(30000)`",
          "en": "`Thread.sleep(30000)`",
          "zh": "`Thread.sleep(30000)`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Izolálja a hibát és korlátozza a várakozási időt minden szakértőnél.",
        "en": "Isolates failures and bounds latency per specialist.",
        "zh": "隔离单个故障并为每位专家限定超时。"
      }
    },
    {
      "title": {
        "hu": "Google Play Pro Előfizetés",
        "en": "Google Play Pro Subscription Flow",
        "zh": "Google Play Pro 订阅流程"
      },
      "scenario": {
        "hu": "Az Android Play Store alkalmazásban fel akarod oldani az 50–54. Pro tanórákat.",
        "en": "Unlocking Pro lessons 50–54 inside your Android Google Play app.",
        "zh": "在 Google Play 上架的 Android 应用内解锁第 50–54 节 Pro 课程。"
      },
      "options": [
        {
          "hu": "Google Play Billing + szerveroldali nyugtázás (`acknowledgePurchase`)",
          "en": "Google Play Billing + backend verification & `acknowledgePurchase`",
          "zh": "Google Play Billing + 后端验签与 `acknowledgePurchase`"
        },
        {
          "hu": "Sima boolean `SharedPreferences`-ben",
          "en": "Plain boolean in `SharedPreferences`",
          "zh": "在 `SharedPreferences` 存明文布尔值"
        },
        {
          "hu": "Nyugtázás kihagyása",
          "en": "Skip acknowledgment",
          "zh": "跳过确认步骤"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Megfelel a Google Play szabályoknak és megelőzi a 3 napos automatikus visszatérítést.",
        "en": "Meets Play policy and prevents 3-day automatic refunds.",
        "zh": "符合 Play 政策并防止 3 天自动退款。"
      }
    }
  ],
  "mcpLab": [
    {
      "title": {
        "hu": "Szegmens-alapú Útvonal-védelem",
        "en": "Segment-Based Path Sandbox",
        "zh": "基于路径段的沙箱防护"
      },
      "prompt": {
        "hu": "Hogyan akadályozza meg `target.startsWith(base)` a `/app` vs `/app-secrets` kijátszást?",
        "en": "How does `java.nio.file.Path.startsWith(base)` defeat `/app` vs `/app-secrets`?",
        "zh": "`java.nio.file.Path.startsWith(base)` 如何防御 `/app` 与 `/app-secrets` 绕过？"
      },
      "options": [
        "Teljes mappanév-szegmenseket hasonlít, nem nyers karaktersorozatot",
        "Compares whole directory path segments rather than raw string prefixes",
        "按完整目录段比对，而非裸字符串前缀"
      ],
      "answer": 0,
      "explain": {
        "hu": "Ezért biztonságosabb a `java.nio.file.Path`, mint a nyers `String.startsWith`!",
        "en": "Always prefer `java.nio.file.Path` over `String.startsWith` for sandboxes!",
        "zh": "路径沙箱中务必优先使用 `java.nio.file.Path` 而非 `String.startsWith`！"
      }
    },
    {
      "title": {
        "hu": "Timing-biztos Webhook Összehasonlítás",
        "en": "Timing-Safe Webhook Check",
        "zh": "防计时攻击 Webhook 验签"
      },
      "prompt": {
        "hu": "Melyik metódus védi a Ktor Stripe webhookot a timing támadások ellen?",
        "en": "Which method protects your Ktor Stripe webhook against timing attacks?",
        "zh": "哪个方法可保护 Ktor Stripe Webhook 免受计时攻击？"
      },
      "options": [
        "`MessageDigest.isEqual(computed, expected)`",
        "`computed == expected`",
        "`computed.toString()`"
      ],
      "answer": 0,
      "explain": {
        "hu": "Konstans idejű bájt-összehasonlítás kriptográfiai aláírásokhoz.",
        "en": "Constant-time byte comparison for cryptographic MACs.",
        "zh": "专为密码学 MAC 设计的恒定时间字节比较。"
      }
    },
    {
      "title": {
        "hu": "Android API Kulcs Védelem",
        "en": "Protecting User API Keys on Android",
        "zh": "保护 Android 上的用户 API 密钥"
      },
      "prompt": {
        "hu": "Mi a biztonságos megoldás BYOK kulcs tárolására Androidon?",
        "en": "What is the secure way to store a user's BYOK key on Android?",
        "zh": "在 Android 上存储用户 BYOK 密钥的安全方案是什么？"
      },
      "options": [
        "Android Keystore-ral titkosított tárolás",
        "Titkosítatlan `SharedPreferences`",
        "Beleégetve az APK-ba"
      ],
      "answer": 0,
      "explain": {
        "hu": "A hardveresen támogatott Keystore megvédi a titkosító kulcsot.",
        "en": "Hardware-backed Keystore protects the encryption key material.",
        "zh": "硬件级 Keystore 保护底层加密密钥材料。"
      }
    },
    {
      "title": {
        "hu": "Kotlin Ellenőrző Kapu",
        "en": "Kotlin Agent Verification Gate",
        "zh": "Kotlin 智能体验证门禁"
      },
      "prompt": {
        "hu": "Melyik parancsot futtassa az ágens minden Kotlin/Gradle szerkesztés után?",
        "en": "Which command should your coding agent run after every Kotlin edit?",
        "zh": "编程智能体每次修改 Kotlin 代码后应运行哪条验证命令？"
      },
      "options": [
        "`./gradlew check test`",
        "`echo ok`",
        "`rm build.gradle.kts`"
      ],
      "answer": 0,
      "explain": {
        "hu": "A K2 fordító, lint/detekt és JUnit/runTest tesztek együtt futnak.",
        "en": "Runs K2 compilation, static checks, and JUnit/coroutine tests together.",
        "zh": "联合运行 K2 编译、静态检查与 JUnit/协程测试。"
      }
    }
  ]
};
