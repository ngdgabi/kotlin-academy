window.ACADEMY_LESSONS_PART1 = [
  {
    "id": "l01",
    "num": 1,
    "track": "kotlin-core",
    "tier": "free",
    "title": {
      "hu": "`val`, `var` és Kotlin 2.1 Null-biztonság",
      "en": "val, var & Kotlin 2.1 Null Safety",
      "zh": "val、var 与 Kotlin 2.1 空安全"
    },
    "summary": {
      "hu": "NullPointerException kizárása fordítási időben `Int?`, `?.` és `?:` operátorokkal.",
      "en": "Eliminate NullPointerException at compile time with `Int?`, `?.`, and Elvis `?:`.",
      "zh": "用 `Int?`、`?.` 与 Elvis `?:` 在编译期消灭空指针异常。"
    },
    "code": "fun formatSensor(tempC: Int?): String {\n  val label = tempC?.let { \"$it°C\" } ?: \"Offline (null)\"\n  return label\n}\n\nfun main() {\n  println(formatSensor(0))\n  println(formatSensor(null))\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "tempC",
            "v": "0"
          },
          {
            "k": "label",
            "v": "\"0°C\""
          }
        ],
        "out": [
          "0°C"
        ],
        "explain": {
          "hu": "A `tempC?.let { ... }` csak `null` esetén marad ki — a `0` teljesen érvényes!",
          "en": "`tempC?.let { ... }` skips only `null`, keeping real `0°C` intact!",
          "zh": "`tempC?.let { ... }` 仅在 `null` 时跳过，完整保留真实 `0°C`！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "tempC",
            "v": "null"
          },
          {
            "k": "label",
            "v": "\"Offline (null)\""
          }
        ],
        "out": [
          "Offline (null)"
        ],
        "explain": {
          "hu": "A Kotlin típusrendszer kényszeríti a biztonságos `null` kezelést `!!` nélkül.",
          "en": "Kotlin's type system enforces safe `null` handling without risky `!!`.",
          "zh": "Kotlin 类型系统强制安全处理 `null`，无需危险的 `!!`。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Tedd be az `AGENTS.md`-be: TILOS a `!!` (not-null assertion) produkciós Kotlin kódban!",
      "en": "Ban `!!` in `AGENTS.md` so coding agents always handle nullability explicitly!",
      "zh": "在 `AGENTS.md` 中明文禁止 `!!`，要求智能体始终显式处理可空性！"
    },
    "quiz": {
      "q": {
        "hu": "Miért kerüld a `!!` operátort éles Kotlin kódban?",
        "en": "Why should you avoid the `!!` operator in production Kotlin?",
        "zh": "为何生产级 Kotlin 代码应避免使用 `!!`？"
      },
      "opts": [
        {
          "hu": "`NullPointerException`-nel összeomlik, ha az érték futásidőben `null`",
          "en": "It throws `NullPointerException` at runtime whenever the value is `null`",
          "zh": "一旦运行时值为 `null` 会立即抛出 `NullPointerException` 崩溃"
        },
        {
          "hu": "Lassítja a Gradle-t",
          "en": "Slows Gradle builds",
          "zh": "拖慢 Gradle 构建"
        },
        {
          "hu": "Nem működik `Int?` típussal",
          "en": "Does not work with `Int?`",
          "zh": "不支持 `Int?`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Használj `?.`, `?:` vagy `if (x != null)` okos típus-szűkítést (smart cast)!",
        "en": "Prefer `?.`, `?:`, or `if (x != null)` smart casts instead!",
        "zh": "优先使用 `?.`、`?:` 或 `if (x != null)` 智能类型转换！"
      }
    }
  },
  {
    "id": "l02",
    "num": 2,
    "track": "kotlin-core",
    "tier": "free",
    "title": {
      "hu": "`data class` és Immutábilis `.copy()`",
      "en": "Immutable Models with data class & .copy()",
      "zh": "data class 与不可变 .copy()"
    },
    "summary": {
      "hu": "Automatikus `equals`, `hashCode`, `toString` és `.copy()` állapot-frissítésekhez.",
      "en": "Get value equality, destructuring, and immutable `.copy()` updates for free.",
      "zh": "免费获得值相等性、解构与不可变 `.copy()` 状态更新。"
    },
    "code": "data class UiState(\n  val query: String = \"\",\n  val loading: Boolean = false\n)\n\nval initial = UiState()\nval updated = initial.copy(query = \"compose\", loading = true)",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "fields",
            "v": "all val (immutable)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A kizárólag `val` mezőkkel írt `data class` ideális Jetpack Compose állapot-objektum.",
          "en": "All-`val` `data class` models are ideal for Jetpack Compose UI state.",
          "zh": "全 `val` 字段的 `data class` 是 Jetpack Compose 状态的完美载体。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "initial.loading",
            "v": "false"
          },
          {
            "k": "updated.loading",
            "v": "true"
          }
        ],
        "out": [
          "UiState(query=\"compose\", loading=true)"
        ],
        "explain": {
          "hu": "A `.copy()` új példányt ad, így a StateFlow pontosan érzékeli a változást!",
          "en": "`.copy()` creates a fresh instance so `StateFlow` emits cleanly!",
          "zh": "`.copy()` 返回全新实例，确保 `StateFlow` 准确触发更新！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Compose + `StateFlow` architektúrában mindig immutábilis `data class` + `.copy()` mintát generáltass ágensekkel!",
      "en": "Enforce immutable `data class` + `.copy()` for every Compose `StateFlow` UI model.",
      "zh": "在所有 Compose `StateFlow` 状态模型中强制使用不可变 `data class` 与 `.copy()`。"
    },
    "quiz": {
      "q": {
        "hu": "Miért nem szabad `var` mezőket helyben módosítani egy `StateFlow<UiState>` belsejében?",
        "en": "Why shouldn't you mutate `var` properties in place inside `StateFlow<UiState>`?",
        "zh": "为何不应原地修改 `StateFlow<UiState>` 内部的 `var` 属性？"
      },
      "opts": [
        {
          "hu": "Mert `equals()` azonosnak látja a régi és új referenciát, így a Compose nem frissül!",
          "en": "Because `equals()` compares the same object to itself and skips UI emission!",
          "zh": "因为 `equals()` 比较同一引用返回相等，导致 Compose 跳过界面刷新！"
        },
        {
          "hu": "Mert a Kotlin nem ismeri a `var`-t",
          "en": "Kotlin lacks `var`",
          "zh": "Kotlin 没有 `var`"
        },
        {
          "hu": "Mert törli a memóriát",
          "en": "Clears memory",
          "zh": "清空内存"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Immutábilis `.copy()` garantálja a tiszta egyirányú adatfolyamot (UDF).",
        "en": "Immutable `.copy()` guarantees clean Unidirectional Data Flow (UDF).",
        "zh": "不可变 `.copy()` 保障清晰的单向数据流（UDF）。"
      }
    }
  },
  {
    "id": "l03",
    "num": 3,
    "track": "kotlin-core",
    "tier": "free",
    "title": {
      "hu": "`sealed interface` és Kimerítő `when`",
      "en": "Sealed Hierarchies & Exhaustive when",
      "zh": "密封接口与穷尽 when 表达式"
    },
    "summary": {
      "hu": "Típustiszta eredmény- és UI-állapotok fordítási idejű teljességgel.",
      "en": "Model UI and agent results as `sealed interface` hierarchies checked by `when`.",
      "zh": "用 `sealed interface` 建模 UI 与智能体状态并由 `when` 编译期穷尽检查。"
    },
    "code": "sealed interface AgentResult {\n  data object Loading : AgentResult\n  data class Success(val text: String) : AgentResult\n  data class Failure(val reason: String) : AgentResult\n}\n\nfun render(r: AgentResult): String = when (r) {\n  AgentResult.Loading -> \"Thinking...\"\n  is AgentResult.Success -> r.text\n  is AgentResult.Failure -> \"Error: ${r.reason}\"\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "singleton",
            "v": "data object Loading"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Kotlin 2.x `data object` tiszta `toString()`-ot ad paraméter nélküli állapotokhoz.",
          "en": "`data object` provides clean `toString()` for payload-free states.",
          "zh": "`data object` 为无参状态提供清晰的 `toString()` 输出。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "exhaustive",
            "v": "true (no else needed)"
          }
        ],
        "out": [
          "Compiler checks all 3 branches!"
        ],
        "explain": {
          "hu": "Ha új `sealed` ág kerül be, a fordító azonnal jelzi minden elmaradt `when`-nél!",
          "en": "Adding a new subtype flags every unhandled `when` at compile time!",
          "zh": "新增子类型时编译器立刻标出所有遗漏的 `when` 分支！"
        }
      }
    ],
    "agenticNote": {
      "hu": "MCP válaszokhoz és ágens állapotgépekhez mindig `sealed interface` + `when`-t használj `else` ág nélkül!",
      "en": "Model MCP tool states with `sealed interface` + exhaustive `when` (no catch-all `else`)!",
      "zh": "用 `sealed interface` 配合无兜底 `else` 的穷尽 `when` 建模 MCP 状态！"
    },
    "quiz": {
      "q": {
        "hu": "Miért hasznos elhagyni az `else` ágat egy `sealed interface`-en futó `when` kifejezésből?",
        "en": "Why avoid a catch-all `else` branch in a `when` over a `sealed interface`?",
        "zh": "在遍历 `sealed interface` 的 `when` 中为何要省略 `else` 分支？"
      },
      "opts": [
        {
          "hu": "Mert új alosztály felvételekor a Kotlin fordító azonnal figyelmeztet minden hiányzó esetre",
          "en": "So the Kotlin compiler flags any newly added subtype at compile time",
          "zh": "新增子类型时 Kotlin 编译器会立即报错提示所有遗漏处理点"
        },
        {
          "hu": "Mert az `else` szintaktikai hiba",
          "en": "Because `else` is illegal",
          "zh": "因为 `else` 非法"
        },
        {
          "hu": "Mert gyorsítja a Wi-Fi-t",
          "en": "Speeds up Wi-Fi",
          "zh": "加速 Wi-Fi"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Fordítási idejű biztonsági háló minden állapotgéphez.",
        "en": "Compile-time safety net for every state machine.",
        "zh": "为所有状态机提供编译期安全网。"
      }
    }
  },
  {
    "id": "l04",
    "num": 4,
    "track": "kotlin-core",
    "tier": "free",
    "title": {
      "hu": "Kiterjesztő Függvények és Scope Függvények",
      "en": "Extension Functions & Scope Helpers",
      "zh": "扩展函数与作用域函数"
    },
    "summary": {
      "hu": "Tiszta domain DSL írása `String.sanitizePrompt()` és `let`/`apply` segítségével.",
      "en": "Extend existing types cleanly without inheritance via extension functions.",
      "zh": "无需继承即可用扩展函数优雅扩展既有类型。"
    },
    "code": "fun String.normalizePrompt(): String =\n  trim().replace(Regex(\"\\\\s+\"), \" \")\n\nval clean = \"  Audit   Main.kt  \".normalizePrompt()",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "receiver",
            "v": "String"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A kiterjesztő függvény új, olvasható metódust ad meglévő típusokhoz öröklődés nélkül.",
          "en": "Extension functions add readable APIs to existing classes without subclassing.",
          "zh": "扩展函数无需继承即可为现有类添加流畅的领域方法。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "clean",
            "v": "\"Audit Main.kt\""
          }
        ],
        "out": [
          "Normalized: \"Audit Main.kt\""
        ],
        "explain": {
          "hu": "Statikusan feloldódik fordításkor — nulla futásidejű overhead!",
          "en": "Resolved statically at compile time with zero runtime overhead!",
          "zh": "在编译期静态解析，零运行时开销！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Kotlin extension függvényekkel tömör, könnyen tesztelhető prompt- és JSON-feldolgozó segédeket írhatsz.",
      "en": "Use Kotlin extensions for concise, easily unit-tested prompt and JSON helpers.",
      "zh": "用 Kotlin 扩展函数编写简洁且易测的提示词与 JSON 清洗工具。"
    },
    "quiz": {
      "q": {
        "hu": "Hogyan oldódnak fel a Kotlin kiterjesztő függvények (extension functions)?",
        "en": "How are Kotlin extension functions dispatched?",
        "zh": "Kotlin 扩展函数是如何分派解析的？"
      },
      "opts": [
        {
          "hu": "Statikusan, fordítási időben a deklarált típus alapján",
          "en": "Statically at compile time based on the declared receiver type",
          "zh": "在编译期根据声明类型静态解析"
        },
        {
          "hu": "Módosítják a `java.lang.String` bájtkódját",
          "en": "They mutate `java.lang.String` bytecode",
          "zh": "修改 `java.lang.String` 字节码"
        },
        {
          "hu": "Reflection-nel futásidőben",
          "en": "Via runtime reflection",
          "zh": "通过运行时反射"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Biztonságos, gyors és nem szennyezi az eredeti osztályt.",
        "en": "Safe, fast, and never alters the original class binary.",
        "zh": "既安全高效，又不侵入原类字节码。"
      }
    }
  },
  {
    "id": "l05",
    "num": 5,
    "track": "kotlin-core",
    "tier": "free",
    "title": {
      "hu": "Gyűjtemények: `mapNotNull`, `filter`, `maxByOrNull`",
      "en": "Collections: mapNotNull & maxByOrNull",
      "zh": "集合高阶函数：mapNotNull 与 maxByOrNull"
    },
    "summary": {
      "hu": "Null-biztos kollekció-feldolgozás egyetlen funkcionális láncolattal.",
      "en": "Process nullable datasets cleanly with `mapNotNull` and `maxByOrNull`.",
      "zh": "使用 `mapNotNull` 与 `maxByOrNull` 优雅处理可空集合。"
    },
    "code": "val readings = listOf(-7, -2, null, 0)\nval online = readings.filterNotNull()\nval warmest = online.maxOrNull()",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "online",
            "v": "[-7, -2, 0]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `filterNotNull()` típusbiztosan `List<Int>`-té szűkíti a `List<Int?>`-t, megtartva a `0`-t!",
          "en": "`filterNotNull()` narrows `List<Int?>` to `List<Int>` while keeping `0`!",
          "zh": "`filterNotNull()` 将 `List<Int?>` 收窄为 `List<Int>` 并保留 `0`！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "warmest",
            "v": "0"
          }
        ],
        "out": [
          "Warmest active reading: 0°C"
        ],
        "explain": {
          "hu": "Üres lista esetén `maxOrNull()` biztonságosan `null`-t ad kivétel nélkül.",
          "en": "On an empty list, `maxOrNull()` safely returns `null` without throwing.",
          "zh": "空列表调用 `maxOrNull()` 安全返回 `null` 而不抛异常。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Nagy gyűjteményeknél használd az `.asSequence()` lusta láncolatot a közbülső listák elkerüléséhez!",
      "en": "Add `.asSequence()` for large multi-step chains to avoid intermediate list allocations.",
      "zh": "对大型多步集合流水线加上 `.asSequence()` 避免中间集合分配。"
    },
    "quiz": {
      "q": {
        "hu": "Mit ad vissza az `emptyList<Int>().maxOrNull()` Kotlinban?",
        "en": "What does `emptyList<Int>().maxOrNull()` return in Kotlin?",
        "zh": "Kotlin 中 `emptyList<Int>().maxOrNull()` 返回什么？"
      },
      "opts": [
        {
          "hu": "`null` (kivétel dobása nélkül)",
          "en": "`null` safely without throwing",
          "zh": "安全返回 `null`，不抛异常"
        },
        {
          "hu": "`0`",
          "en": "`0`",
          "zh": "`0`"
        },
        {
          "hu": "`NoSuchElementException`",
          "en": "`NoSuchElementException`",
          "zh": "`NoSuchElementException`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Kotlin `*OrNull` családja megelőzi a váratlan futásidejű kivételeket.",
        "en": "Kotlin's `*OrNull` family eliminates surprise runtime crashes.",
        "zh": "Kotlin 的 `*OrNull` 系列函数彻底消除意外运行时异常。"
      }
    }
  },
  {
    "id": "l06",
    "num": 6,
    "track": "kotlin-core",
    "tier": "free",
    "title": {
      "hu": "`value class` Nulla-költségű Típus-csomagolókhoz",
      "en": "Zero-Overhead Inline Value Classes",
      "zh": "零开销内联值类 (value class)"
    },
    "summary": {
      "hu": "Kizárja, hogy `TenantId` és `UserId` véletlenül felcserélődjön!",
      "en": "Prevent mixing up `TenantId` and `UserId` strings at zero runtime cost.",
      "zh": "以零运行时开销防止 `TenantId` 与 `UserId` 字符串混用。"
    },
    "code": "@JvmInline\nvalue class TenantId(val raw: String)\n\nfun loadIndex(tenant: TenantId) = \"rag:${tenant.raw}\"",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "inline",
            "v": "@JvmInline value class"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Futásidőben sima `String`-ként tárolódik, fordításkor viszont szigorú típusként ellenőrzött!",
          "en": "Compiles down to a raw `String` at runtime while enforcing strong types at compile time!",
          "zh": "编译期严格区分类型，运行时内联为普通 `String` 零额外分配！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "indexKey",
            "v": "\"rag:acme\""
          }
        ],
        "out": [
          "Scoped index key: \"rag:acme\""
        ],
        "explain": {
          "hu": "Megakadályozza a multi-tenant ID-k felcserélését paraméterlistákban.",
          "en": "Prevents swapping `TenantId` and `UserId` arguments accidentally.",
          "zh": "彻底杜绝参数列表中误传 `TenantId` 与 `UserId`。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Multi-tenant AI backendekben csomagold `TenantId`, `AgentId` és `ApiKey` értékeket `@JvmInline value class`-ba!",
      "en": "Wrap `TenantId` and `AgentId` in `@JvmInline value class` across multi-tenant Kotlin backends.",
      "zh": "在多租户 Kotlin 后端中用 `@JvmInline value class` 包装 `TenantId` 与 `AgentId`。"
    },
    "quiz": {
      "q": {
        "hu": "Mi a `@JvmInline value class` fő előnye Kotlinban?",
        "en": "What is the main advantage of a `@JvmInline value class` in Kotlin?",
        "zh": "Kotlin `@JvmInline value class` 的核心优势是什么？"
      },
      "opts": [
        {
          "hu": "Erős fordítási idejű típusbiztonság anélkül, hogy futásidőben plusz wrapper objektumot allokálna",
          "en": "Compile-time domain type safety without allocating extra wrapper objects at runtime",
          "zh": "提供编译期领域类型安全，同时运行时零额外包装对象分配"
        },
        {
          "hu": "Automatikusan SQL táblát hoz létre",
          "en": "Creates SQL tables",
          "zh": "自动建 SQL 表"
        },
        {
          "hu": "Csak Androidon létezik",
          "en": "Android only",
          "zh": "仅限 Android"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ideális domain-vezérelt és biztonságkritikus rendszerekhez.",
        "en": "Ideal for domain-driven and security-sensitive codebases.",
        "zh": "非常适合领域驱动与安全关键代码库。"
      }
    }
  },
  {
    "id": "l07",
    "num": 7,
    "track": "kotlin-core",
    "tier": "free",
    "title": {
      "hu": "`Result<T>` és `runCatching` Funkcionális Hibakezelés",
      "en": "Functional Errors with Result<T>",
      "zh": "使用 Result<T> 进行函数式错误处理"
    },
    "summary": {
      "hu": "Hibák továbbítása értékekként, tiszta láncolással.",
      "en": "Model fallible operations cleanly with `Result<T>` and `fold`.",
      "zh": "用 `Result<T>` 与 `fold` 优雅建模可能失败的操作。"
    },
    "code": "fun parsePort(raw: String): Result<Int> = runCatching {\n  val p = raw.toInt()\n  require(p in 1..65535) { \"Port out of range\" }\n  p\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "raw",
            "v": "\"4210\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `require(...)` tömör, beszédes `IllegalArgumentException`-t dob hibás tartományra.",
          "en": "`require(...)` enforces preconditions with clear error messages.",
          "zh": "`require(...)` 以清晰错误信息校验前置条件。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "result",
            "v": "Result.success(4210)"
          }
        ],
        "out": [
          "Parsed valid port: 4210"
        ],
        "explain": {
          "hu": "Figyelem: coroutines-ban SOHA ne nyeld el a `CancellationException`-t `runCatching`-gel!",
          "en": "Caution: in coroutines, always rethrow `CancellationException`—never swallow it!",
          "zh": "注意：在协程中切勿用 `runCatching` 吞掉 `CancellationException`！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Coroutines-ban a `CancellationException` elnyelése tönkreteszi a strukturált megszakítást — írj rá lint szabályt!",
      "en": "Swallowing `CancellationException` breaks structured concurrency—flag it in `AGENTS.md`!",
      "zh": "吞掉 `CancellationException` 会破坏结构化并发取消，务必写入 `AGENTS.md`！"
    },
    "quiz": {
      "q": {
        "hu": "Milyen kritikus szabályra kell figyelni `runCatching` vagy `catch (e: Exception)` esetén Kotlin coroutines-ban?",
        "en": "What critical rule applies to `runCatching` or `catch (e: Exception)` inside Kotlin coroutines?",
        "zh": "在 Kotlin 协程中使用 `runCatching` 或 `catch (e: Exception)` 时必须遵守什么铁律？"
      },
      "opts": [
        {
          "hu": "A `CancellationException`-t mindig újra kell dobni (`rethrow`), hogy működjön a strukturált megszakítás",
          "en": "Always rethrow `CancellationException` so structured cancellation propagates properly",
          "zh": "必须重新抛出 `CancellationException`，确保结构化取消正常传播"
        },
        {
          "hu": "Mindig el kell nyelni minden hibát",
          "en": "Swallow every throwable",
          "zh": "吞掉所有异常"
        },
        {
          "hu": "Nem használható `suspend`-ben",
          "en": "Illegal in `suspend`",
          "zh": "禁止在 `suspend` 中使用"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `CancellationException` normál vezérlési jel, nem üzleti hiba.",
        "en": "`CancellationException` is a normal lifecycle signal, not an application error.",
        "zh": "`CancellationException` 是正常的生命周期取消信号而非业务错误。"
      }
    }
  },
  {
    "id": "l08",
    "num": 8,
    "track": "kotlin-core",
    "tier": "free",
    "title": {
      "hu": "`kotlinx.serialization` Reflexió-mentes JSON",
      "en": "Reflection-Free JSON with kotlinx.serialization",
      "zh": "无反射 JSON 库 kotlinx.serialization"
    },
    "summary": {
      "hu": "Fordítási időben generált, KMP-kompatibilis szigorú JSON szerializátor.",
      "en": "Serialize and parse strict JSON at compile time across JVM, Android, iOS, and JS.",
      "zh": "在编译期生成无反射 JSON 序列化代码，全平台兼容 KMP。"
    },
    "code": "import kotlinx.serialization.*\nimport kotlinx.serialization.json.Json\n\n@Serializable\ndata class RpcToolCall(val id: Int, val method: String)\n\nval json = Json { ignoreUnknownKeys = true }\nval req = json.decodeFromString<RpcToolCall>(\"\"\"{\"id\":1,\"method\":\"tools/list\"}\"\"\")",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "plugin",
            "v": "@Serializable (compile-time)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Nulla futásidejű reflexió = gyorsabb Android indítás és 100% Kotlin Multiplatform kompatibilitás!",
          "en": "Zero runtime reflection means faster Android startup and full KMP portability!",
          "zh": "零运行时反射意味着更快的 Android 启动速度与完整的 KMP 跨平台兼容！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "req",
            "v": "RpcToolCall(id=1, method=\"tools/list\")"
          }
        ],
        "out": [
          "Decoded JSON-RPC request cleanly"
        ],
        "explain": {
          "hu": "Az `ignoreUnknownKeys = true` rugalmasan kezeli az új külső API mezőket.",
          "en": "`ignoreUnknownKeys = true` keeps clients resilient as external APIs evolve.",
          "zh": "`ignoreUnknownKeys = true` 让客户端优雅兼容外部 API 新增字段。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Minden Kotlin MCP és LLM payloadhoz `kotlinx.serialization`-t használj a régi reflexiós Gson helyett!",
      "en": "Use `kotlinx.serialization` instead of reflection-based Gson for every Kotlin AI/MCP payload!",
      "zh": "所有 Kotlin AI 与 MCP 载荷一律采用 `kotlinx.serialization` 替代旧版 Gson！"
    },
    "quiz": {
      "q": {
        "hu": "Miért előnyösebb a `kotlinx.serialization` a Gson-nál modern Kotlin/Android projektekben?",
        "en": "Why is `kotlinx.serialization` preferred over Gson in modern Kotlin projects?",
        "zh": "为何现代 Kotlin 项目首选 `kotlinx.serialization` 而非 Gson？"
      },
      "opts": [
        {
          "hu": "Fordítási idejű, reflexió-mentes, tiszteli a Kotlin null-biztonságot és alapértékeket, és KMP-kompatibilis",
          "en": "Compile-time, reflection-free, respects Kotlin nullability & defaults, and supports KMP",
          "zh": "编译期无反射、严格尊重 Kotlin 可空性与默认值且支持 KMP"
        },
        {
          "hu": "Mert nem kell hozzá Kotlin",
          "en": "Works without Kotlin",
          "zh": "不需要 Kotlin"
        },
        {
          "hu": "Mert HTML-t generál",
          "en": "Generates HTML",
          "zh": "生成 HTML"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Gson reflexióval képes `null`-t írni egy nem-null `String` mezőbe — a `kotlinx.serialization` sosem!",
        "en": "Gson can inject `null` into non-null Kotlin fields via reflection; `kotlinx.serialization` never does!",
        "zh": "Gson 反射可能把 `null` 塞进非空字段，而 `kotlinx.serialization` 绝不会！"
      }
    }
  },
  {
    "id": "l09",
    "num": 9,
    "track": "kotlin-core",
    "tier": "free",
    "title": {
      "hu": "Kotlin 2.1 Guard Feltételek `when`-ben",
      "en": "Kotlin 2.1 Guard Conditions in when",
      "zh": "Kotlin 2.1 when 表达式守卫条件"
    },
    "summary": {
      "hu": "Tömör mintaillesztés + extra `if` feltétel egyetlen ágon.",
      "en": "Combine type/value matching with inline `if` guards in Kotlin 2.1 `when`.",
      "zh": "在 Kotlin 2.1 `when` 分支中将类型匹配与内联 `if` 守卫结合。"
    },
    "code": "fun classify(r: AgentResult): String = when (r) {\n  is AgentResult.Success if r.text.isBlank() -> \"Empty reply\"\n  is AgentResult.Success -> \"OK: ${r.text}\"\n  is AgentResult.Failure -> \"Failed: ${r.reason}\"\n  AgentResult.Loading -> \"Running\"\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "guard",
            "v": "is Success if r.text.isBlank()"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Kotlin 2.1-ben a `when` ágakon közvetlenül használható `if` őrfeltétel!",
          "en": "Kotlin 2.1 supports concise inline `if` guards right on `when` branches!",
          "zh": "Kotlin 2.1 支持在 `when` 分支上直接书写简洁的 `if` 守卫！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "matched",
            "v": "OK: \"All checks green\""
          }
        ],
        "out": [
          "Classified cleanly without nested ifs"
        ],
        "explain": {
          "hu": "Megszünteti a mélyen egymásba ágyazott `if` blokkokat az ágens-routerekben.",
          "en": "Eliminates deeply nested `if` blocks inside agent routers.",
          "zh": "彻底消除智能体路由器中层层嵌套的 `if` 代码块。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Ágens válasz-routereknél a Kotlin 2.1 `when` guard feltételek kristálytiszta döntési táblákat adnak.",
      "en": "Kotlin 2.1 `when` guards make agent decision tables crystal clear.",
      "zh": "Kotlin 2.1 的 `when` 守卫让智能体决策路由表一目了然。"
    },
    "quiz": {
      "q": {
        "hu": "Milyen szintaktikai újdonságot hozott a Kotlin 2.1 a `when` kifejezésekbe?",
        "en": "What ergonomic feature did Kotlin 2.1 add to `when` expressions?",
        "zh": "Kotlin 2.1 为 `when` 表达式引入了什么便捷特性？"
      },
      "opts": [
        {
          "hu": "Ág-szintű `if` őrfeltételeket (pl. `is Success if r.text.isBlank() -> ...`)",
          "en": "Branch-level `if` guard conditions (e.g., `is Success if r.text.isBlank() -> ...`)",
          "zh": "分支级 `if` 守卫条件（如 `is Success if r.text.isBlank() -> ...`）"
        },
        {
          "hu": "Eltörölte a `sealed` osztályokat",
          "en": "Removed sealed classes",
          "zh": "移除了密封类"
        },
        {
          "hu": "Kikapcsolta a null-ellenőrzést",
          "en": "Disabled null safety",
          "zh": "禁用空安全"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Laposabb, kifejezőbb és jobban olvasható vezérlési logika.",
        "en": "Produces flatter, more expressive branching logic.",
        "zh": "让分支逻辑更扁平、更具表现力。"
      }
    }
  },
  {
    "id": "l10",
    "num": 10,
    "track": "kotlin-core",
    "tier": "free",
    "title": {
      "hu": "Gradle Kotlin DSL (`build.gradle.kts`)",
      "en": "Gradle Kotlin DSL (`build.gradle.kts`)",
      "zh": "Gradle Kotlin DSL 构建配置"
    },
    "summary": {
      "hu": "Típustiszta függőségek, Kotlin 2.1 K2 fordító és `./gradlew check test`.",
      "en": "Configure Kotlin 2.1 K2 builds and verification tasks cleanly in `build.gradle.kts`.",
      "zh": "在 `build.gradle.kts` 中配置 Kotlin 2.1 K2 编译与校验任务。"
    },
    "code": "plugins {\n  kotlin(\"jvm\") version \"2.1.0\"\n  kotlin(\"plugin.serialization\") version \"2.1.0\"\n}\n\ntasks.test {\n  useJUnitPlatform()\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "compiler",
            "v": "Kotlin 2.1 K2 (2x faster)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Kotlin 2.1 K2 fordító akár kétszer gyorsabb fordítást és okosabb típus-következtetést ad.",
          "en": "Kotlin 2.1's K2 compiler delivers up to 2x faster builds and smarter inference.",
          "zh": "Kotlin 2.1 的 K2 编译器带来最高 2 倍构建提速与更强类型推断。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "cmd",
            "v": "./gradlew check test"
          }
        ],
        "out": [
          "JUnit 5 + ktlint/detekt check ready"
        ],
        "explain": {
          "hu": "A `./gradlew check test` a Kotlin kódoló ágensek központi ellenőrző kapuja.",
          "en": "`./gradlew check test` serves as the canonical verification gate for Kotlin agents.",
          "zh": "`./gradlew check test` 是 Kotlin 编程智能体的核心验证门禁。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Használj Gradle Version Catalogot (`libs.versions.toml`), így a kódoló ágens nem rontja el a verziószámokat!",
      "en": "Use Gradle Version Catalogs (`libs.versions.toml`) so agents keep dependency versions consistent.",
      "zh": "使用 Gradle Version Catalogs（`libs.versions.toml`），确保智能体保持依赖版本统一。"
    },
    "quiz": {
      "q": {
        "hu": "Melyik Gradle parancs futtatja egyszerre a statikus ellenőrzéseket és a unit teszteket?",
        "en": "Which Gradle command runs both static checks and unit tests?",
        "zh": "哪条 Gradle 命令可同时执行静态检查与单元测试？"
      },
      "opts": [
        {
          "hu": "`./gradlew check test`",
          "en": "`./gradlew check test`",
          "zh": "`./gradlew check test`"
        },
        {
          "hu": "`./gradlew cleanOnly`",
          "en": "`./gradlew cleanOnly`",
          "zh": "`./gradlew cleanOnly`"
        },
        {
          "hu": "`rm -rf .gradle`",
          "en": "`rm -rf .gradle`",
          "zh": "`rm -rf .gradle`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `check` task összefogja a teszteket, lintet és detekt/ktlint kapukat.",
        "en": "The `check` lifecycle task aggregates tests and static analysis gates.",
        "zh": "`check` 生命周期任务统一聚合测试与静态分析门禁。"
      }
    }
  },
  {
    "id": "l11",
    "num": 11,
    "track": "compose",
    "tier": "free",
    "title": {
      "hu": "Jetpack Compose `@Composable` Alapok",
      "en": "Jetpack Compose @Composable Basics",
      "zh": "Jetpack Compose @Composable 基础"
    },
    "summary": {
      "hu": "Deklaratív Material 3 UI XML layoutok nélkül.",
      "en": "Build declarative Material 3 interfaces directly in Kotlin without XML.",
      "zh": "直接用 Kotlin 构建声明式 Material 3 界面，彻底告别 XML。"
    },
    "code": "@Composable\nfun StatusPill(label: String, active: Boolean) {\n  Surface(tonalElevation = if (active) 4.dp else 1.dp) {\n    Text(text = label, modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp))\n  }\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "annotation",
            "v": "@Composable"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Compose fordító-plugin okos újrakompozíciós (recomposition) kódot generál.",
          "en": "The Compose compiler plugin generates smart skipping & recomposition logic.",
          "zh": "Compose 编译器插件自动生成智能跳过与重组代码。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "modifier",
            "v": "padding(12.dp, 6.dp)"
          }
        ],
        "out": [
          "Rendered Material 3 StatusPill"
        ],
        "explain": {
          "hu": "Az XML és `findViewById` eltűnt — teljes típusbiztonság és azonnali Preview!",
          "en": "No XML or `findViewById`—full Kotlin type safety and instant Previews!",
          "zh": "彻底告别 XML 与 `findViewById`，享完整类型安全与实时预览！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Minden újrafelhasználható Compose komponens fogadjon opcionális `modifier: Modifier = Modifier` paramétert!",
      "en": "Give every reusable `@Composable` an optional `modifier: Modifier = Modifier` parameter!",
      "zh": "每个可复用 `@Composable` 组件都应接收可选的 `modifier: Modifier = Modifier` 参数！"
    },
    "quiz": {
      "q": {
        "hu": "Mi a Jetpack Compose konvenció a `modifier` paraméterre újrafelhasználható komponenseknél?",
        "en": "What is the Jetpack Compose convention for `modifier` parameters on reusable components?",
        "zh": "可复用 Jetpack Compose 组件的 `modifier` 参数应遵循什么约定？"
      },
      "opts": [
        {
          "hu": "Az első opcionális paraméter legyen `modifier: Modifier = Modifier`",
          "en": "Expose `modifier: Modifier = Modifier` as the first optional parameter",
          "zh": "将 `modifier: Modifier = Modifier` 作为第一个可选参数暴露"
        },
        {
          "hu": "Soha ne fogadjon `Modifier`-t",
          "en": "Never accept a `Modifier`",
          "zh": "永不接收 `Modifier`"
        },
        {
          "hu": "Globális `var modifier`",
          "en": "Use a global `var modifier`",
          "zh": "使用全局 `var modifier`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így a hívó fél rugalmasan szabhatja a méretet, margót és elrendezést.",
        "en": "Allows callers to configure layout, padding, and sizing cleanly.",
        "zh": "让调用方灵活配置布局、外边距与尺寸。"
      }
    }
  },
  {
    "id": "l12",
    "num": 12,
    "track": "compose",
    "tier": "free",
    "title": {
      "hu": "`remember`, `rememberSaveable` és State Hoisting",
      "en": "remember, rememberSaveable & State Hoisting",
      "zh": "remember、rememberSaveable 与状态提升"
    },
    "summary": {
      "hu": "Állapot megőrzése újrakompozíción és képernyő-elforgatáson át.",
      "en": "Preserve UI state across recompositions and configuration changes cleanly.",
      "zh": "在重组与屏幕旋转配置变更期间妥善保留界面状态。"
    },
    "code": "@Composable\nfun PromptInput(value: String, onValueChange: (String) -> Unit) {\n  OutlinedTextField(value = value, onValueChange = onValueChange, label = { Text(\"Prompt\") })\n}\n\n@Composable\nfun PromptScreen() {\n  var prompt by rememberSaveable { mutableStateOf(\"\") }\n  PromptInput(value = prompt, onValueChange = { prompt = it })\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "pattern",
            "v": "Stateless (Hoisted)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `PromptInput` állapotmentes: értéket kap lefelé, eseményt küld felfelé — így triviálisan tesztelhető!",
          "en": "`PromptInput` is stateless (state down, events up), making it effortless to test!",
          "zh": "`PromptInput` 无状态（状态向下、事件向上），极其易于预览与测试！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "rememberSaveable",
            "v": "survives rotation"
          }
        ],
        "out": [
          "Prompt text preserved across screen rotation"
        ],
        "explain": {
          "hu": "A `rememberSaveable` elforgatáskor és process-death után is megőrzi a beírt szöveget!",
          "en": "`rememberSaveable` survives screen rotation and Android process death!",
          "zh": "`rememberSaveable` 可在屏幕旋转与系统杀进程重建后完整保留输入！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Ágens prompt-mezőknél mindig `rememberSaveable`-t használj, hogy egy elforgatás ne törölje ki a felhasználó hosszú kérdését!",
      "en": "Use `rememberSaveable` on AI prompt boxes so rotating a phone never erases a user's prompt!",
      "zh": "在 AI 输入框上使用 `rememberSaveable`，避免手机横竖屏切换丢失用户输入！"
    },
    "quiz": {
      "q": {
        "hu": "Mi a fő különbség `remember` és `rememberSaveable` között Androidon?",
        "en": "What is the key difference between `remember` and `rememberSaveable` on Android?",
        "zh": "Android 上 `remember` 与 `rememberSaveable` 的核心区别是什么？"
      },
      "opts": [
        {
          "hu": "A `rememberSaveable` túléli a konfiguráció-váltást (elforgatás) és a process-death-et is",
          "en": "`rememberSaveable` also survives configuration changes (rotation) and process death",
          "zh": "`rememberSaveable` 还能在屏幕旋转与进程重建后保留状态"
        },
        {
          "hu": "A `remember` nem működik Compose-ban",
          "en": "`remember` fails in Compose",
          "zh": "`remember` 在 Compose 中无效"
        },
        {
          "hu": "A `rememberSaveable` felhőbe ment",
          "en": "`rememberSaveable` uploads to cloud",
          "zh": "`rememberSaveable` 上传到云端"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Bundle-be menti az alap típusokat (vagy egyéni `Saver`-rel a modelleket).",
        "en": "Saves state into Android's `Bundle` across Activity recreations.",
        "zh": "在 Activity 重建期间将状态自动保存至 Android `Bundle`。"
      }
    }
  },
  {
    "id": "l13",
    "num": 13,
    "track": "compose",
    "tier": "free",
    "title": {
      "hu": "`derivedStateOf` Felesleges Recomposition Ellen",
      "en": "Preventing Extra Recompositions with derivedStateOf",
      "zh": "用 derivedStateOf 减少冗余重组"
    },
    "summary": {
      "hu": "Gyakran változó görgetési pozícióból ritkán változó boolean kinyerése.",
      "en": "Convert rapidly changing scroll offsets into rare boolean recompositions.",
      "zh": "将高频变化的滚动偏移转化为低频触发的布尔状态。"
    },
    "code": "val listState = rememberLazyListState()\nval showScrollToBottom by remember {\n  derivedStateOf { listState.firstVisibleItemIndex > 2 }\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "scrollIndex",
            "v": "0 -> 1 -> 2 -> 3"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `listState` minden pixelnél változik, de a `showScrollToBottom` csak akkor billen, ha átlépi a 2-t!",
          "en": "`listState` ticks on every pixel, yet `showScrollToBottom` only flips when crossing 2!",
          "zh": "`listState` 每像素都在变，而 `showScrollToBottom` 仅在跨越阈值 2 时才触发重组！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "recomposition",
            "v": "minimal (60-120fps)"
          }
        ],
        "out": [
          "Scroll-to-bottom FAB toggled cleanly"
        ],
        "explain": {
          "hu": "Sima 120fps görgetés hosszú AI chat beszélgetéseknél is.",
          "en": "Keeps long AI chat threads scrolling effortlessly at 120fps.",
          "zh": "保障超长 AI 聊天记录保持 120fps 丝滑滚动。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Mindig használj `derivedStateOf`-ot görgetés-alapú gombokhoz — ez a Compose teljesítmény-optimalizálás klasszikusa.",
      "en": "Always wrap scroll-threshold UI toggles in `derivedStateOf` for smooth Compose chats.",
      "zh": "将依赖滚动阈值的 UI 按钮开关包裹在 `derivedStateOf` 中以保障丝滑体验。"
    },
    "quiz": {
      "q": {
        "hu": "Mikor érdemes `derivedStateOf`-ot használni Jetpack Compose-ban?",
        "en": "When should you use `derivedStateOf` in Jetpack Compose?",
        "zh": "何时应在 Jetpack Compose 中使用 `derivedStateOf`？"
      },
      "opts": [
        {
          "hu": "Ha a bemeneti állapot sokkal gyakrabban változik, mint a belőle számolt UI eredmény (pl. scroll -> gomb láthatóság)",
          "en": "When inputs change far more frequently than the derived UI result (e.g., scroll offset -> show button)",
          "zh": "当输入状态变化频率远高于派生界面结果时（如滚动偏移 -> 显示按钮）"
        },
        {
          "hu": "Minden egyes változónál",
          "en": "On every single variable",
          "zh": "每个变量都必须用"
        },
        {
          "hu": "Hálózati kérések küldésére",
          "en": "For sending HTTP requests",
          "zh": "用于发送网络请求"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Drasztikusan csökkenti a felesleges újrakompozíciók számát.",
        "en": "Dramatically cuts unnecessary recompositions during animations/scrolling.",
        "zh": "大幅削减动画与滚动期间的冗余重组。"
      }
    }
  },
  {
    "id": "l14",
    "num": 14,
    "track": "compose",
    "tier": "free",
    "title": {
      "hu": "`LazyColumn` Stabil `key`-jel és `contentType`-pal",
      "en": "LazyColumn with Stable Keys & contentType",
      "zh": "带稳定 key 与 contentType 的 LazyColumn"
    },
    "summary": {
      "hu": "Több ezres üzenet- és loglisták zökkenőmentes virtualizációja.",
      "en": "Virtualize large chat and log feeds cleanly with `key` and `contentType`.",
      "zh": "借助 `key` 与 `contentType` 高效虚拟化海量聊天与日志列表。"
    },
    "code": "LazyColumn {\n  items(\n    items = messages,\n    key = { it.id },\n    contentType = { it.role }\n  ) { msg ->\n    MessageBubble(msg)\n  }\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "key",
            "v": "msg.id"
          },
          {
            "k": "contentType",
            "v": "msg.role"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `key` megőrzi az elemek állapotát, a `contentType` pedig hatékonyabb kompozíció-újrahasznosítást ad!",
          "en": "`key` preserves item identity and `contentType` optimizes slot reuse across user/agent rows!",
          "zh": "`key` 保持条目身份，`contentType` 优化用户/智能体不同行类型的槽位复用！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "rendered",
            "v": "only visible rows"
          }
        ],
        "out": [
          "Virtualized LazyColumn at 120fps"
        ],
        "explain": {
          "hu": "Soha ne használj `Column` + `verticalScroll`-t dinamikus hosszú listákra!",
          "en": "Never use `Column` + `verticalScroll` for unbounded lists!",
          "zh": "切勿用 `Column` + `verticalScroll` 渲染长动态列表！"
        }
      }
    ],
    "agenticNote": {
      "hu": "AI chat appokban a `contentType = { it.role }` különösen nagy gyorsulást ad, mert a user és tool kártyák elrendezése eltér.",
      "en": "Setting `contentType = { it.role }` speeds up mixed user/agent/tool Compose feeds significantly.",
      "zh": "设置 `contentType = { it.role }` 可显著加速混合用户/工具卡片的列表滑动。"
    },
    "quiz": {
      "q": {
        "hu": "Miért segít a `contentType` megadása vegyes elemeket tartalmazó `LazyColumn`-ban?",
        "en": "Why does providing `contentType` improve performance in a heterogeneous `LazyColumn`?",
        "zh": "在异构 `LazyColumn` 中提供 `contentType` 为何能提升性能？"
      },
      "opts": [
        {
          "hu": "A Compose csak azonos típusú sorok kompozícióját hasznosítja újra görgetés közben",
          "en": "Compose reuses compositions strictly across items of matching `contentType`",
          "zh": "Compose 仅在相同 `contentType` 的条目间复用组合树，避免无效重建"
        },
        {
          "hu": "Elrejti a duplikátumokat",
          "en": "Hides duplicates",
          "zh": "隐藏重复项"
        },
        {
          "hu": "Rendezi a listát",
          "en": "Sorts the list",
          "zh": "自动排序"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kevesebb csomópont-újraépítés = nulla akadás görgetéskor.",
        "en": "Less node churn means zero jank while flinging fast.",
        "zh": "更少的节点重建带来零掉帧的快速滑动。"
      }
    }
  },
  {
    "id": "l15",
    "num": 15,
    "track": "compose",
    "tier": "free",
    "title": {
      "hu": "`LaunchedEffect` és `DisposableEffect`",
      "en": "Side Effects: LaunchedEffect & DisposableEffect",
      "zh": "副作用：LaunchedEffect 与 DisposableEffect"
    },
    "summary": {
      "hu": "Coroutines és külső hallgatók tiszta életciklus-kezelése Compose-ban.",
      "en": "Tie coroutines and external listeners safely to composition lifetime.",
      "zh": "将协程与外部监听器安全绑定至组合生命周期。"
    },
    "code": "@Composable\nfun LiveBanner(query: String, onResult: (String) -> Unit) {\n  LaunchedEffect(query) {\n    delay(250) // debounce — auto-cancelled if query changes!\n    onResult(\"Searched: $query\")\n  }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "key",
            "v": "query"
          },
          {
            "k": "autoCancel",
            "v": "true"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha `query` megváltozik 250ms-on belül, a `LaunchedEffect` automatikusan megszakítja az előző coroutine-t!",
          "en": "If `query` changes within 250ms, `LaunchedEffect` cancels the prior coroutine automatically!",
          "zh": "若 250ms 内 `query` 变化，`LaunchedEffect` 会自动取消上一次协程！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "dispatched",
            "v": "\"Searched: mcp\""
          }
        ],
        "out": [
          "Debounced search triggered cleanly"
        ],
        "explain": {
          "hu": "Külső nem-coroutine callbackekhez (pl. listener regisztráció) használd a `DisposableEffect`-et `onDispose`-szal.",
          "en": "Use `DisposableEffect` with `onDispose` for non-coroutine listener cleanup.",
          "zh": "非协程监听器清理请使用带 `onDispose` 的 `DisposableEffect`。"
        }
      }
    ],
    "agenticNote": {
      "hu": "A 4 soros `LaunchedEffect(query) { delay(250); ... }` tökéletes beépített debounce keresőmezőkhöz!",
      "en": "A 4-line `LaunchedEffect(query) { delay(250); ... }` is an idiomatic Compose debounce!",
      "zh": "4 行 `LaunchedEffect(query) { delay(250); ... }` 即是地道的 Compose 防抖实现！"
    },
    "quiz": {
      "q": {
        "hu": "Mi történik egy `LaunchedEffect(query)` coroutine-nal, amikor a `query` kulcs megváltozik?",
        "en": "What happens to a `LaunchedEffect(query)` coroutine when `query` changes?",
        "zh": "当 `query` 键改变时，`LaunchedEffect(query)` 中的协程会怎样？"
      },
      "opts": [
        {
          "hu": "A régi coroutine automatikusan megszakad (cancel) és új indul az új értékkel",
          "en": "The previous coroutine cancels automatically and a new one launches",
          "zh": "旧协程自动取消，并基于新键值启动新协程"
        },
        {
          "hu": "Mindkettő párhuzamosan fut tovább",
          "en": "Both keep running",
          "zh": "两者继续并行运行"
        },
        {
          "hu": "Kivételt dob",
          "en": "Throws an exception",
          "zh": "抛出异常"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Strukturált konkurencia közvetlenül a Compose fában.",
        "en": "Structured concurrency built straight into the Compose tree.",
        "zh": "结构化并发直接内建于 Compose 组合树中。"
      }
    }
  },
  {
    "id": "l16",
    "num": 16,
    "track": "compose",
    "tier": "free",
    "title": {
      "hu": "ViewModel + `StateFlow` + `collectAsStateWithLifecycle`",
      "en": "ViewModel & collectAsStateWithLifecycle",
      "zh": "ViewModel 与 collectAsStateWithLifecycle"
    },
    "summary": {
      "hu": "Akkumulátor-kímélő, életciklus-tudatos állapotgyűjtés Androidon.",
      "en": "Collect `StateFlow` in Compose safely with lifecycle awareness.",
      "zh": "在 Compose 中以生命周期感知的方式安全收集 `StateFlow`。"
    },
    "code": "class AgentViewModel : ViewModel() {\n  private val _ui = MutableStateFlow(UiState())\n  val ui: StateFlow<UiState> = _ui.asStateFlow()\n\n  fun updateQuery(q: String) {\n    _ui.update { it.copy(query = q) }\n  }\n}\n// In Compose: val state by vm.ui.collectAsStateWithLifecycle()",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "atomic",
            "v": "_ui.update { it.copy(...) }"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `_ui.update { ... }` szálbiztos, atomi CAS frissítést végez versenyhelyzet nélkül!",
          "en": "`_ui.update { ... }` performs atomic thread-safe updates without race conditions!",
          "zh": "`_ui.update { ... }` 执行线程安全的原子更新，杜绝竞态！"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "lifecycle",
            "v": "paused in background"
          }
        ],
        "out": [
          "Stopped collecting automatically when app backgrounded"
        ],
        "explain": {
          "hu": "A `collectAsStateWithLifecycle()` leállítja a gyűjtést, amikor az app háttérbe kerül — kíméli az akkut!",
          "en": "`collectAsStateWithLifecycle()` pauses collection when backgrounded, saving battery!",
          "zh": "`collectAsStateWithLifecycle()` 在应用退至后台时自动暂停收集，显著省电！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Android Compose projektekben MINDIG `collectAsStateWithLifecycle()`-t használj sima `collectAsState()` helyett!",
      "en": "Always use `collectAsStateWithLifecycle()` over plain `collectAsState()` on Android!",
      "zh": "在 Android Compose 项目中一律优先使用 `collectAsStateWithLifecycle()`！"
    },
    "quiz": {
      "q": {
        "hu": "Miért preferáljuk a `collectAsStateWithLifecycle()`-t a `collectAsState()` helyett Androidon?",
        "en": "Why prefer `collectAsStateWithLifecycle()` over `collectAsState()` on Android?",
        "zh": "在 Android 上为何首选 `collectAsStateWithLifecycle()` 而非 `collectAsState()`？"
      },
      "opts": [
        {
          "hu": "Háttérbe kerüléskor automatikusan felfüggeszti a Flow gyűjtését, kímélve az akkumulátort és hálózatot",
          "en": "It automatically stops collecting when the UI moves to the background, saving battery & bandwidth",
          "zh": "界面进入后台时自动暂停流收集，节省电量与流量"
        },
        {
          "hu": "Mert gyorsabban fordít",
          "en": "Compiles faster",
          "zh": "编译更快"
        },
        {
          "hu": "Mert kikapcsolja a ViewModelt",
          "en": "Disables ViewModel",
          "zh": "禁用 ViewModel"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A hivatalos Android architektúra ajánlása minden `StateFlow` fogyasztáshoz.",
        "en": "Official Android architecture guidance for every `StateFlow`.",
        "zh": "这是官方推荐的 Android `StateFlow` 消费方式。"
      }
    }
  },
  {
    "id": "l17",
    "num": 17,
    "track": "compose",
    "tier": "free",
    "title": {
      "hu": "Típusos Compose Navigation (`@Serializable` Route)",
      "en": "Type-Safe Compose Navigation",
      "zh": "类型安全的 Compose 导航"
    },
    "summary": {
      "hu": "Nincs több törékeny string-URL összeillesztés — `@Serializable` route objektumok!",
      "en": "Replace brittle route strings with `@Serializable` route objects in Navigation Compose.",
      "zh": "用 `@Serializable` 路由对象替代易错的字符串路径拼接。"
    },
    "code": "@Serializable data object HomeRoute\n@Serializable data class LessonRoute(val num: Int)\n\n// navController.navigate(LessonRoute(num = 45))",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "route",
            "v": "LessonRoute(num = 45)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Navigation Compose 2.8+ teljes fordítási idejű típusellenőrzést ad az útvonal-argumentumokra!",
          "en": "Navigation Compose 2.8+ gives full compile-time type safety on route arguments!",
          "zh": "Navigation Compose 2.8+ 为路由参数提供完整编译期类型安全！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "navigated",
            "v": "LessonRoute(45)"
          }
        ],
        "out": [
          "Navigated safely to Lesson 45"
        ],
        "explain": {
          "hu": "Elírt paraméternév vagy rossz típus azonnal fordítási hiba lesz.",
          "en": "Misspelled argument names or wrong types fail immediately at compile time.",
          "zh": "参数名拼写或类型错误在编译期即可被立即捕获。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Típusos `LessonRoute` objektumokkal egy AI ágens biztonságosan adhat hozzá új képernyőket elírt URL-ek nélkül.",
      "en": "Typed `@Serializable` routes prevent coding agents from breaking navigation paths.",
      "zh": "类型化 `@Serializable` 路由可防止智能体破坏导航路径。"
    },
    "quiz": {
      "q": {
        "hu": "Mi a `@Serializable data class LessonRoute(val num: Int)` előnye a `\"lesson/{num}\"` string-route-tal szemben?",
        "en": "What is the advantage of `@Serializable data class LessonRoute(val num: Int)` over `\"lesson/{num}\"` strings?",
        "zh": "`@Serializable` 路由类相比 `\"lesson/{num}\"` 字符串有何优势？"
      },
      "opts": [
        {
          "hu": "Teljes fordítási idejű típusbiztonság és automatikus argumentum-szerializáció",
          "en": "Full compile-time type safety and automatic argument serialization",
          "zh": "完整编译期类型安全与自动参数序列化"
        },
        {
          "hu": "Kikapcsolja a vissza gombot",
          "en": "Disables Back button",
          "zh": "禁用返回键"
        },
        {
          "hu": "Csak XML-ben működik",
          "en": "XML only",
          "zh": "仅 XML 可用"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Megszünteti a futásidejű `IllegalArgumentException` navigációs hibákat.",
        "en": "Eliminates runtime navigation argument parsing crashes.",
        "zh": "彻底消除运行时导航参数解析崩溃。"
      }
    }
  },
  {
    "id": "l18",
    "num": 18,
    "track": "compose",
    "tier": "free",
    "title": {
      "hu": "Material 3 Dynamic Color és Adaptív Design",
      "en": "Material 3 Dynamic Color & Adaptive UI",
      "zh": "Material 3 动态配色与自适应界面"
    },
    "summary": {
      "hu": "Rendszerszínek, sötét mód és tablet-elrendezés egyetlen témából.",
      "en": "Adapt automatically to Android Dynamic Color, Dark Theme, and tablet sizes.",
      "zh": "自动适配 Android 动态取色、深色主题与平板多窗格尺寸。"
    },
    "code": "@Composable\nfun AcademyTheme(dark: Boolean = isSystemInDarkTheme(), content: @Composable () -> Unit) {\n  val scheme = if (dark) darkColorScheme(primary = Color(0xFF7F52FF)) else lightColorScheme(primary = Color(0xFF6200EE))\n  MaterialTheme(colorScheme = scheme, content = content)\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "dark",
            "v": "true"
          },
          {
            "k": "primary",
            "v": "#7F52FF"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `MaterialTheme.colorScheme` központilag biztosítja a kontrasztos tokeneket.",
          "en": "`MaterialTheme.colorScheme` supplies consistent high-contrast tokens everywhere.",
          "zh": "`MaterialTheme.colorScheme` 全局提供一致的高对比度设计令牌。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "rendered",
            "v": "Material 3 Theme active"
          }
        ],
        "out": [
          "Adaptive theme applied across all screens"
        ],
        "explain": {
          "hu": "Használj `MaterialTheme.colorScheme.surface` / `onSurface` tokeneket fix színek helyett!",
          "en": "Reference `surface` and `onSurface` tokens instead of hardcoded hex values!",
          "zh": "优先引用 `surface` 与 `onSurface` 语义令牌而非硬编码色值！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Material 3 tokenekkel az ágens által generált komponensek automatikusan WCAG-kontrasztosak világos és sötét módban is.",
      "en": "Material 3 semantic tokens keep agent-built UI high-contrast in both Light and Dark themes.",
      "zh": "Material 3 语义令牌保障智能体生成的界面在浅深色模式下均具备高对比度。"
    },
    "quiz": {
      "q": {
        "hu": "Miért érdemes `MaterialTheme.colorScheme.onSurface`-t használni fix `Color.White` helyett?",
        "en": "Why prefer `MaterialTheme.colorScheme.onSurface` over hardcoded `Color.White`?",
        "zh": "为何优先使用 `MaterialTheme.colorScheme.onSurface` 而非硬编码 `Color.White`？"
      },
      "opts": [
        {
          "hu": "Automatikusan megfelelő kontrasztot ad mind sötét, mind világos témában",
          "en": "It guarantees readable contrast automatically in both Dark and Light themes",
          "zh": "在深色与浅色主题下均自动保证清晰可读的对比度"
        },
        {
          "hu": "Mert a `Color.White` nem létezik",
          "en": "`Color.White` does not exist",
          "zh": "`Color.White` 不存在"
        },
        {
          "hu": "Mert kisebb az APK",
          "en": "Shrinks APK",
          "zh": "缩小 APK"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Megelőzi a „fehér szöveg fehér háttéren” hibát témaváltáskor.",
        "en": "Prevents invisible white-on-white text when toggling themes.",
        "zh": "避免切换主题时出现白底白字不可见的事故。"
      }
    }
  },
  {
    "id": "l19",
    "num": 19,
    "track": "compose",
    "tier": "free",
    "title": {
      "hu": "Compose Animációk (`animateContentSize`, `AnimatedContent`)",
      "en": "Compose Animations & AnimatedContent",
      "zh": "Compose 动画与 AnimatedContent"
    },
    "summary": {
      "hu": "Folyamatos állapotváltások ágens kártyák és kinyíló panelek között.",
      "en": "Animate layout changes and state transitions smoothly in Compose.",
      "zh": "在 Compose 中平滑过渡布局尺寸与状态切换。"
    },
    "code": "AnimatedContent(targetState = isRunning, label = \"agent-status\") { running ->\n  if (running) CircularProgressIndicator(modifier = Modifier.size(18.dp))\n  else Text(\"Ready ✓\")\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "targetState",
            "v": "true -> false"
          },
          {
            "k": "label",
            "v": "\"agent-status\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `label` paraméter az Android Studio Animation Preview-ban segíti a pontos finomhangolást.",
          "en": "The `label` parameter makes animations inspectable in Android Studio Preview.",
          "zh": "`label` 参数便于在 Android Studio 动画预览中精细调试。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "rendered",
            "v": "\"Ready ✓\""
          }
        ],
        "out": [
          "Smooth crossfade transition completed"
        ],
        "explain": {
          "hu": "Kiegészíthető `Modifier.animateContentSize()`-szal kinyíló válasz-kártyáknál.",
          "en": "Pair with `Modifier.animateContentSize()` for expanding AI response cards.",
          "zh": "可搭配 `Modifier.animateContentSize()` 让展开的 AI 回复卡片丝滑过渡。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Streamelő kártyákhoz használj finom `animateContentSize()`-ot, hogy az új sorok ne ugráljanak durván.",
      "en": "Use gentle `animateContentSize()` on streaming cards so growing text flows smoothly.",
      "zh": "为流式回复卡片添加柔和的 `animateContentSize()`，让增长内容流畅过渡。"
    },
    "quiz": {
      "q": {
        "hu": "Melyik Compose API cseréli animáltan két különböző állapot tartalmát?",
        "en": "Which Compose API animates transitions between two distinct state contents?",
        "zh": "哪个 Compose API 用于在两种不同状态内容间执行平滑过渡动画？"
      },
      "opts": [
        {
          "hu": "`AnimatedContent(targetState = ...)`",
          "en": "`AnimatedContent(targetState = ...)`",
          "zh": "`AnimatedContent(targetState = ...)`"
        },
        {
          "hu": "`LazyRow`",
          "en": "`LazyRow`",
          "zh": "`LazyRow`"
        },
        {
          "hu": "`rememberSaveable`",
          "en": "`rememberSaveable`",
          "zh": "`rememberSaveable`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Alapértelmezett fade + scale átmenetet ad, amely tetszőlegesen testreszabható.",
        "en": "Provides smooth default fade+scale transitions with full customization.",
        "zh": "内置平滑淡入缩放过渡并支持完全自定义。"
      }
    }
  },
  {
    "id": "l20",
    "num": 20,
    "track": "compose",
    "tier": "free",
    "title": {
      "hu": "Kotlin Multiplatform (KMP) és Compose Multiplatform",
      "en": "Kotlin Multiplatform (KMP) & expect/actual",
      "zh": "Kotlin 多平台 (KMP) 与 expect/actual"
    },
    "summary": {
      "hu": "Közös üzleti, AI és MCP logika Androidra, iOS-re, Desktopra és Webre!",
      "en": "Share core Kotlin domain, AI, and MCP logic across Android, iOS, Desktop, and Web.",
      "zh": "在 Android、iOS、桌面与 Web 间共享核心 Kotlin 领域、AI 与 MCP 逻辑。"
    },
    "code": "// commonMain\nexpect fun platformName(): String\n\n// androidMain: actual fun platformName() = \"Android\"\n// iosMain:     actual fun platformName() = \"iOS\"\nfun agentBanner() = \"Running on ${platformName()}\"",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "commonMain",
            "v": "expect fun platformName()"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `commonMain` 100%-ban platform-független Kotlin kódot tartalmaz.",
          "en": "`commonMain` holds 100% platform-agnostic Kotlin code.",
          "zh": "`commonMain` 包含 100% 与平台无关的纯 Kotlin 代码。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "output",
            "v": "\"Running on Android\" / \"Running on iOS\""
          }
        ],
        "out": [
          "Shared KMP core compiled for Android & iOS"
        ],
        "explain": {
          "hu": "A Weather Report, RAG motor és Ktor kliens egyetlen KMP modulból fut minden eszközön!",
          "en": "Weather Report, RAG ranking, and Ktor clients run across every platform from one KMP module!",
          "zh": "气象分析器、RAG 检索引擎与 Ktor 客户端可从同一 KMP 模块跨全平台运行！"
        }
      }
    ],
    "agenticNote": {
      "hu": "KMP + Ktor + `kotlinx.serialization` segítségével egyetlen kódbázisból építhetsz Android és iOS AI klienseket!",
      "en": "Pair KMP + Ktor + `kotlinx.serialization` to share your entire AI/MCP client across Android & iOS!",
      "zh": "结合 KMP、Ktor 与 `kotlinx.serialization`，一套代码跨 Android 与 iOS 共享完整 AI/MCP 客户端！"
    },
    "quiz": {
      "q": {
        "hu": "Mire szolgál az `expect` / `actual` kulcsszó-páros Kotlin Multiplatformban?",
        "en": "What does the `expect` / `actual` keyword pair do in Kotlin Multiplatform?",
        "zh": "Kotlin Multiplatform 中 `expect` 与 `actual` 关键字组合的作用是什么？"
      },
      "opts": [
        {
          "hu": "Közös felületet deklarál `commonMain`-ben, és platform-specifikus megvalósítást ad Android/iOS/JVM célokra",
          "en": "Declares a common API in `commonMain` with platform-specific implementations per target",
          "zh": "在 `commonMain` 声明公共接口，并为 Android/iOS/JVM 等目标提供原生实现"
        },
        {
          "hu": "Unit teszteket futtat",
          "en": "Runs unit tests",
          "zh": "运行单元测试"
        },
        {
          "hu": "CSS-t fordít",
          "en": "Compiles CSS",
          "zh": "编译 CSS"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Tisztán elválasztja a megosztott logikát a natív rendszerhívásoktól.",
        "en": "Cleanly separates shared business logic from native OS APIs.",
        "zh": "清晰分离共享业务逻辑与底层原生系统调用。"
      }
    }
  },
  {
    "id": "l21",
    "num": 21,
    "track": "coroutines",
    "tier": "free",
    "title": {
      "hu": "`suspend` Függvények és Strukturált Konkurencia",
      "en": "Suspend Functions & Structured Concurrency",
      "zh": "挂起函数与结构化并发"
    },
    "summary": {
      "hu": "Nem-blokkoló aszinkron kód `coroutineScope` és `async`/`await` segítségével.",
      "en": "Write clean non-blocking async code with `suspend`, `coroutineScope`, and `async`.",
      "zh": "用 `suspend`、`coroutineScope` 与 `async` 编写清晰非阻塞异步代码。"
    },
    "code": "suspend fun fetchSummary(): String = coroutineScope {\n  val hill = async { fetchTemp(\"Hill\") }\n  val park = async { fetchTemp(\"Park\") }\n  \"Hill=${hill.await()}, Park=${park.await()}\"\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "concurrent",
            "v": "hill + park launched"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `async` egyszerre indítja el a két független hálózati lekérdezést.",
          "en": "`async` launches both independent network fetches concurrently.",
          "zh": "`async` 并发启动两个独立的网络请求。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "joined",
            "v": "both awaited"
          }
        ],
        "out": [
          "Result: \"Hill=-7, Park=-2\""
        ],
        "explain": {
          "hu": "A `coroutineScope` megvárja az összes gyermeket, és hiba esetén leállítja a testvéreket!",
          "en": "`coroutineScope` awaits all children and cancels siblings if one fails!",
          "zh": "`coroutineScope` 等待全部子协程完成，任一失败自动取消同级协程！"
        }
      }
    ],
    "agenticNote": {
      "hu": "SOHA ne használj `GlobalScope.launch`-ot! Mindig kötött scope-ot (`viewModelScope`, `coroutineScope`) válassz!",
      "en": "Never use `GlobalScope.launch`—always use structured scopes (`viewModelScope`, `coroutineScope`)!",
      "zh": "绝不使用 `GlobalScope.launch`，始终使用受生命周期约束的作用域！"
    },
    "quiz": {
      "q": {
        "hu": "Miért veszélyes a `GlobalScope.launch` Android és backend Kotlin alkalmazásokban?",
        "en": "Why is `GlobalScope.launch` an anti-pattern in Kotlin apps?",
        "zh": "为何 `GlobalScope.launch` 在 Kotlin 应用中是反模式？"
      },
      "opts": [
        {
          "hu": "Nincs szülő életciklusa, ezért memóriaszivárgást és elárvult háttér-munkát okoz",
          "en": "It breaks structured concurrency, leaking memory and orphaned background work",
          "zh": "破坏结构化并发，造成内存泄漏与孤立后台任务"
        },
        {
          "hu": "Mert nem fut párhuzamosan",
          "en": "Cannot run concurrently",
          "zh": "无法并发运行"
        },
        {
          "hu": "Mert szinkron",
          "en": "It is synchronous",
          "zh": "它是同步的"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A kötött scope automatikusan takarít képernyő-bezáráskor.",
        "en": "Bound scopes cancel cleanly the moment their owner closes.",
        "zh": "受约束作用域在宿主销毁瞬间自动取消清理。"
      }
    }
  },
  {
    "id": "l22",
    "num": 22,
    "track": "coroutines",
    "tier": "free",
    "title": {
      "hu": "`Dispatchers.IO`, `Default` és `Main`",
      "en": "Choosing the Right Coroutine Dispatcher",
      "zh": "合理选择协程调度器 (IO / Default / Main)"
    },
    "summary": {
      "hu": "Fő szál védelme `withContext(Dispatchers.IO)` és `Dispatchers.Default` használatával.",
      "en": "Keep main threads responsive by offloading I/O and CPU work with `withContext`.",
      "zh": "用 `withContext` 将 I/O 与密集计算移出主线程，保障界面流畅。"
    },
    "code": "suspend fun readSafeFile(path: String): String =\n  withContext(Dispatchers.IO) {\n    java.io.File(path).readText()\n  }",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "dispatcher",
            "v": "Dispatchers.IO"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Blokkoló fájl/hálózati I/O -> `Dispatchers.IO`; nehéz CPU/vektor matek -> `Dispatchers.Default`!",
          "en": "Blocking file/network I/O -> `Dispatchers.IO`; heavy CPU/vector math -> `Dispatchers.Default`!",
          "zh": "阻塞文件/网络 I/O 用 `Dispatchers.IO`；密集 CPU/向量计算用 `Dispatchers.Default`！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "mainSafe",
            "v": "true"
          }
        ],
        "out": [
          "Read file off Main thread cleanly"
        ],
        "explain": {
          "hu": "A `suspend` függvény így „main-safe”: bárhonnan biztonságosan hívható!",
          "en": "This makes the `suspend` function main-safe for any caller!",
          "zh": "由此该 `suspend` 函数天然具备主线程安全性！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Injektáld a `CoroutineDispatcher`-t konstruktorból, hogy a unit tesztek determinisztikus `StandardTestDispatcher`-rel fussanak!",
      "en": "Inject `CoroutineDispatcher` so unit tests run deterministically with `StandardTestDispatcher`!",
      "zh": "通过构造函数注入 `CoroutineDispatcher`，让单元测试可用 `StandardTestDispatcher` 确定性运行！"
    },
    "quiz": {
      "q": {
        "hu": "Melyik dispatcher való 100 000 elemű vektor koszinusz-hasonlóság kiszámítására?",
        "en": "Which dispatcher is best suited for CPU-intensive cosine similarity over 100,000 vectors?",
        "zh": "计算 10 万条向量的 CPU 密集型余弦相似度应选用哪个调度器？"
      },
      "opts": [
        {
          "hu": "`Dispatchers.Default`",
          "en": "`Dispatchers.Default`",
          "zh": "`Dispatchers.Default`"
        },
        {
          "hu": "`Dispatchers.Main`",
          "en": "`Dispatchers.Main`",
          "zh": "`Dispatchers.Main`"
        },
        {
          "hu": "`Dispatchers.Unconfined`",
          "en": "`Dispatchers.Unconfined`",
          "zh": "`Dispatchers.Unconfined`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `Dispatchers.Default` a CPU magok számához igazított szálkészletet használ.",
        "en": "`Dispatchers.Default` sizes its thread pool to available CPU cores.",
        "zh": "`Dispatchers.Default` 的线程池大小与 CPU 核心数精准匹配。"
      }
    }
  },
  {
    "id": "l23",
    "num": 23,
    "track": "coroutines",
    "tier": "free",
    "title": {
      "hu": "Hideg `Flow<T>` és Reaktív Operátorok",
      "en": "Cold Flows & Reactive Operators",
      "zh": "冷流 Flow<T> 与响应式操作符"
    },
    "summary": {
      "hu": "`flow { emit(...) }`, `debounce`, `flatMapLatest` és hibakezelés.",
      "en": "Compose lazy async streams with `flow`, `debounce`, and `flatMapLatest`.",
      "zh": "用 `flow`、`debounce` 与 `flatMapLatest` 组合惰性异步数据流。"
    },
    "code": "fun tokenStream(): Flow<String> = flow {\n  for (word in listOf(\"Kotlin \", \"2.1 \", \"Coroutines\")) {\n    delay(20)\n    emit(word)\n  }\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "type",
            "v": "Cold Flow<String>"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Flow` „hideg”: semmi nem indul el, amíg valaki nem hívja a `.collect`-et!",
          "en": "A `Flow` is cold: nothing executes until a terminal collector subscribes!",
          "zh": "`Flow` 是冷流：在终端调用 `.collect` 之前不会执行任何代码！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "emitted",
            "v": "\"Kotlin \", \"2.1 \", \"Coroutines\""
          }
        ],
        "out": [
          "Collected streamed tokens incrementally"
        ],
        "explain": {
          "hu": "A `flatMapLatest` keresőmezőknél automatikusan megszakítja az előző lassú lekérdezést!",
          "en": "`flatMapLatest` cancels prior in-flight queries automatically as users type!",
          "zh": "`flatMapLatest` 在用户继续输入时自动取消上一次未完成的查询！"
        }
      }
    ],
    "agenticNote": {
      "hu": "Minden LLM token-folyamot Kotlinban `Flow<String>`-ként adj vissza — így Compose, Ktor és KMP egyaránt fogyaszthatja!",
      "en": "Expose every LLM token stream as `Flow<String>` so Compose, Ktor, and KMP share one API!",
      "zh": "将所有 LLM token 流统一暴露为 `Flow<String>`，通用于 Compose、Ktor 与 KMP！"
    },
    "quiz": {
      "q": {
        "hu": "Mit jelent, hogy egy Kotlin `Flow` „hideg” (cold)?",
        "en": "What does it mean that a Kotlin `Flow` is 'cold'?",
        "zh": "Kotlin `Flow` 是“冷流”意味着什么？"
      },
      "opts": [
        {
          "hu": "A builder blokk csak akkor fut le, amikor egy fogyasztó elkezd gyűjteni belőle (`collect`)",
          "en": "Its producer block runs only when a consumer starts collecting it",
          "zh": "其生产者代码块仅在消费者开始收集（`collect`）时才执行"
        },
        {
          "hu": "Csak télen fut",
          "en": "Only runs in winter",
          "zh": "仅在冬天运行"
        },
        {
          "hu": "Mindig globálisan fut",
          "en": "Always runs globally",
          "zh": "始终在后台全局运行"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ezzel szemben a `StateFlow` és `SharedFlow` meleg (hot) adatfolyam.",
        "en": "In contrast, `StateFlow` and `SharedFlow` are hot streams.",
        "zh": "相对地，`StateFlow` 与 `SharedFlow` 属于热流。"
      }
    }
  },
  {
    "id": "l24",
    "num": 24,
    "track": "coroutines",
    "tier": "free",
    "title": {
      "hu": "`StateFlow` vs `SharedFlow`",
      "en": "Hot Streams: StateFlow vs SharedFlow",
      "zh": "热流对比：StateFlow 与 SharedFlow"
    },
    "summary": {
      "hu": "Tartós UI állapot (`StateFlow`) vs egyszeri események (`SharedFlow`).",
      "en": "Hold sticky UI state in `StateFlow` and broadcast one-off events in `SharedFlow`.",
      "zh": "用 `StateFlow` 持有持久 UI 状态，用 `SharedFlow` 广播一次性事件。"
    },
    "code": "val progressFlow = MutableStateFlow(0)\nval alertsFlow = MutableSharedFlow<String>(extraBufferCapacity = 8)\n\nprogressFlow.value = 50\nalertsFlow.tryEmit(\"Audit finished\")",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "StateFlow",
            "v": "always has .value & conflates"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `StateFlow`-nak mindig van aktuális értéke, és az új feliratkozók azonnal megkapják!",
          "en": "`StateFlow` always holds a current value and replays it to new collectors!",
          "zh": "`StateFlow` 始终持有最新值并自动回放给新订阅者！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "SharedFlow",
            "v": "one-off event emitted"
          }
        ],
        "out": [
          "Alert delivered: \"Audit finished\""
        ],
        "explain": {
          "hu": "Egyszeri snackbar/hiba üzenetekhez ne ismétlődő `StateFlow`-t használj, vagy fogyaszd el ID alapján!",
          "en": "Use `SharedFlow` or event-ID consumption for one-off toast/snackbar alerts.",
          "zh": "一次性提示消息应使用 `SharedFlow` 或基于 ID 消费的状态事件。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Ágens lépés-naplókhoz használd `StateFlow<List<Step>>`-t, hogy képernyő-elforgatás után is teljes maradjon a történet!",
      "en": "Keep agent step history in `StateFlow<List<Step>>` so it survives rotation intact!",
      "zh": "将智能体步骤历史存入 `StateFlow<List<Step>>`，屏幕旋转后依然完整保留！"
    },
    "quiz": {
      "q": {
        "hu": "Miben különbözik alapvetően a `StateFlow` a `SharedFlow`-tól?",
        "en": "How does `StateFlow` fundamentally differ from `SharedFlow`?",
        "zh": "`StateFlow` 与 `SharedFlow` 的根本区别是什么？"
      },
      "opts": [
        {
          "hu": "A `StateFlow`-nak kötelező kezdeti értéke van, eldobja az azonos duplikátumokat, és mindig 1 legfrissebb értéket tárol",
          "en": "`StateFlow` requires an initial value, conflates equal updates, and replays the latest state",
          "zh": "`StateFlow` 必须有初始值、自动去重相同值并回放最新状态"
        },
        {
          "hu": "A `SharedFlow` nem használható coroutines-ban",
          "en": "`SharedFlow` doesn't work with coroutines",
          "zh": "`SharedFlow` 不能用于协程"
        },
        {
          "hu": "Teljesen azonosak",
          "en": "Identical",
          "zh": "完全一样"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `StateFlow` a `SharedFlow` állapot-kezelésre specializált alosztálya.",
        "en": "`StateFlow` is a specialized state-holder subtype of `SharedFlow`.",
        "zh": "`StateFlow` 是专为状态持有优化的 `SharedFlow` 子类型。"
      }
    }
  },
  {
    "id": "l25",
    "num": 25,
    "track": "coroutines",
    "tier": "free",
    "title": {
      "hu": "`Mutex` és `Channel` Szálbiztos Kooperációhoz",
      "en": "Thread-Safe Coordination with Mutex & Channel",
      "zh": "使用 Mutex 与 Channel 实现协程安全协作"
    },
    "summary": {
      "hu": "Nem-blokkoló kölcsönös kizárás (`Mutex.withLock`) `synchronized` helyett.",
      "en": "Protect shared coroutine state cleanly with non-blocking `Mutex.withLock`.",
      "zh": "用非阻塞 `Mutex.withLock` 替代阻塞式 `synchronized` 保护共享状态。"
    },
    "code": "class TokenBucket(private val limit: Int) {\n  private val mutex = Mutex()\n  private var used = 0\n\n  suspend fun trySpend(n: Int): Boolean = mutex.withLock {\n    if (used + n > limit) return false\n    used += n\n    true\n  }\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "lock",
            "v": "non-blocking Mutex.withLock"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Mutex.withLock` felfüggeszti a coroutine-t blokkolás helyett — és a blokkon belül `suspend` is hívható!",
          "en": "`Mutex.withLock` suspends instead of blocking OS threads and allows `suspend` calls inside!",
          "zh": "`Mutex.withLock` 挂起协程而非阻塞系统线程，且内部支持调用 `suspend` 函数！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "used",
            "v": "500"
          },
          {
            "k": "approved",
            "v": "true"
          }
        ],
        "out": [
          "Spent 500 tokens safely across coroutines"
        ],
        "explain": {
          "hu": "Párhuzamos multi-ágens hívásoknál nulla adatverseny!",
          "en": "Zero data races across concurrent multi-agent calls!",
          "zh": "多智能体并发调用下彻底零数据竞争！"
        }
      }
    ],
    "agenticNote": {
      "hu": "SOHA ne hívj `suspend` függvényt Java `synchronized { ... }` blokkon belül — használj Kotlin `Mutex`-et!",
      "en": "Never hold a blocking Java `synchronized` lock across `suspend` calls—use Kotlin `Mutex`!",
      "zh": "切勿在 Java `synchronized` 锁内跨越 `suspend` 挂起点，请使用 Kotlin `Mutex`！"
    },
    "quiz": {
      "q": {
        "hu": "Miért jobb a Kotlin `Mutex.withLock` a Java `synchronized` blokknál coroutines-ban?",
        "en": "Why is Kotlin's `Mutex.withLock` superior to Java `synchronized` inside coroutines?",
        "zh": "在协程中为何 Kotlin `Mutex.withLock` 优于 Java `synchronized`？"
      },
      "opts": [
        {
          "hu": "Felfüggeszti a coroutine-t a szál blokkolása nélkül, így más coroutines tovább futhatnak",
          "en": "It suspends the coroutine instead of blocking the underlying thread",
          "zh": "它挂起协程而非阻塞底层线程，让其他协程继续高效运行"
        },
        {
          "hu": "Kikapcsolja a szálbiztonságot",
          "en": "Disables thread safety",
          "zh": "禁用线程安全"
        },
        {
          "hu": "Csak JVM 8-on működik",
          "en": "JVM 8 only",
          "zh": "仅支持 JVM 8"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Elkerüli a thread-pool kiéheztetését (starvation) magas párhuzamosságnál.",
        "en": "Prevents thread-pool starvation under high concurrency.",
        "zh": "高并发下有效防止线程池饥饿。"
      }
    }
  },
  {
    "id": "l26",
    "num": 26,
    "track": "coroutines",
    "tier": "free",
    "title": {
      "hu": "`withTimeoutOrNull` és Ágens Időkorlátok",
      "en": "Bounded Deadlines with withTimeoutOrNull",
      "zh": "使用 withTimeoutOrNull 设定有界超时"
    },
    "summary": {
      "hu": "Elakadt tool-hívások és hálózati kérések tiszta megszakítása.",
      "en": "Abort hung LLM or MCP calls cleanly with `withTimeoutOrNull`.",
      "zh": "使用 `withTimeoutOrNull` 干净地中止挂起的 LLM 或 MCP 调用。"
    },
    "code": "suspend fun runToolBounded(tool: suspend () -> String): String =\n  withTimeoutOrNull(5_000) { tool() } ?: \"Tool timed out after 5s\"",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "deadline",
            "v": "5000ms"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha a `tool()` 5 másodperc alatt nem fejeződik be, a coroutine automatikusan megszakad.",
          "en": "If `tool()` exceeds 5 seconds, the coroutine cancels automatically.",
          "zh": "若 `tool()` 超过 5 秒未完成，协程会自动取消。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "fallback",
            "v": "\"Tool timed out after 5s\""
          }
        ],
        "out": [
          "Bounded deadline enforced cleanly"
        ],
        "explain": {
          "hu": "A `withTimeoutOrNull` kivétel helyett tisztán `null`-t ad, így Elvis `?:`-vel elegáns fallback írható.",
          "en": "`withTimeoutOrNull` returns `null` on expiry for clean Elvis `?:` fallbacks.",
          "zh": "`withTimeoutOrNull` 超时返回 `null`，可配合 `?:` 优雅降级。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Minden külső MCP és LLM hívást csomagolj `withTimeoutOrNull`-ba, hogy az ágens ciklus sose fagyjon le!",
      "en": "Wrap every external MCP and LLM call in `withTimeoutOrNull` so agent loops never hang!",
      "zh": "将每次外部 MCP 与 LLM 调用包裹在 `withTimeoutOrNull` 中，防止智能体循环卡死！"
    },
    "quiz": {
      "q": {
        "hu": "Mi történik, ha lejár az idő a `withTimeoutOrNull(5_000) { ... }` blokkban?",
        "en": "What happens when the timer expires inside `withTimeoutOrNull(5_000) { ... }`?",
        "zh": "`withTimeoutOrNull(5_000) { ... }` 超时会发生什么？"
      },
      "opts": [
        {
          "hu": "Megszakítja a belső coroutine-t és `null` értékkel tér vissza",
          "en": "Cancels the inner coroutine and returns `null`",
          "zh": "取消内部协程并返回 `null`"
        },
        {
          "hu": "Kilép a JVM-ből",
          "en": "Exits the JVM",
          "zh": "退出 JVM"
        },
        {
          "hu": "Vár még 5 percet",
          "en": "Waits 5 more minutes",
          "zh": "继续等待 5 分钟"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Tisztán illeszkedik a Kotlin null-biztonsági operátoraihoz.",
        "en": "Integrates seamlessly with Kotlin's null-safety operators.",
        "zh": "与 Kotlin 空安全运算符无缝衔接。"
      }
    }
  },
  {
    "id": "l27",
    "num": 27,
    "track": "coroutines",
    "tier": "free",
    "title": {
      "hu": "`supervisorScope` Hibatűrő Párhuzamossághoz",
      "en": "Fault-Tolerant Fan-Out with supervisorScope",
      "zh": "使用 supervisorScope 实现容错并发"
    },
    "summary": {
      "hu": "Egy al-ágens hibája ne állítsa le a többi független ágenst.",
      "en": "Isolate sub-agent failures so sibling tasks keep completing cleanly.",
      "zh": "隔离单个子智能体故障，确保同级任务继续顺利完成。"
    },
    "code": "suspend fun runIndependentAudits(): List<String> = supervisorScope {\n  val a = async { runCatching { auditSecurity() }.getOrElse { \"sec-err\" } }\n  val b = async { runCatching { auditCompose() }.getOrElse { \"ui-err\" } }\n  listOf(a.await(), b.await())\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "scope",
            "v": "supervisorScope"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `coroutineScope`-pal szemben a `supervisorScope`-ban egy gyermek hibája nem lövi le a testvéreket.",
          "en": "Unlike `coroutineScope`, one child failure in `supervisorScope` does not cancel siblings.",
          "zh": "与 `coroutineScope` 不同，`supervisorScope` 中一个子任务失败不会连带取消同级任务。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "results",
            "v": "2 independent reports"
          }
        ],
        "out": [
          "Fault-tolerant multi-agent fan-out complete"
        ],
        "explain": {
          "hu": "Kiváló több független LLM/tool párhuzamos lekérdezésére.",
          "en": "Ideal when querying multiple independent tools or LLMs in parallel.",
          "zh": "非常适合并行查询多个独立工具或模型。"
        }
      }
    ],
    "agenticNote": {
      "hu": "Használj `coroutineScope`-ot, ha minden részfeladat kötelező; és `supervisorScope`-ot, ha részleges eredmény is értékes!",
      "en": "Use `coroutineScope` for all-or-nothing jobs and `supervisorScope` for resilient fan-out!",
      "zh": "全有或全无任务用 `coroutineScope`，容错扇出用 `supervisorScope`！"
    },
    "quiz": {
      "q": {
        "hu": "Miben különbözik a `supervisorScope` a sima `coroutineScope`-tól?",
        "en": "How does `supervisorScope` differ from `coroutineScope`?",
        "zh": "`supervisorScope` 与普通 `coroutineScope` 有何区别？"
      },
      "opts": [
        {
          "hu": "Egy gyermek-coroutine hibája nem szakítja meg automatikusan a többi testvér-coroutine-t",
          "en": "One child coroutine failing does not automatically cancel its siblings",
          "zh": "单个子协程失败不会自动取消其他同级子协程"
        },
        {
          "hu": "Egy szálon fut",
          "en": "Single-threaded only",
          "zh": "仅单线程运行"
        },
        {
          "hu": "Nem várja meg a gyermekeket",
          "en": "Does not await children",
          "zh": "不等待子协程"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kulcsfontosságú minta hibatűrő multi-ágens rendszerekben.",
        "en": "Essential primitive for resilient multi-agent orchestration.",
        "zh": "这是高韧性多智能体编排的关键原语。"
      }
    }
  }
];
