// Curated 15 Granular OOPs Modules for Job Preparation
export const oopsModules = [
  {
    "id": "oops-mod-1",
    "title": "OOP Paradigm & Core Pillars",
    "levelTier": "beginner",
    "durationMinutes": 12,
    "sourceId": "oracle-java-docs",
    "overview": "Procedural vs Object-Oriented programming paradigms, bundling state and behavior into objects, overview of the 4 pillars (Encapsulation, Abstraction, Inheritance, Polymorphism), and High Cohesion vs Low Coupling.",
    "diagram": "[Procedural]: Global/Shared Structs <--- Separate Functions()\n[OOP Object]: [Private State + Public Methods/Contract] <---> [Collaborating Object]",
    "keyPoints": [
      "Encapsulation bundles data and methods while hiding internal state behind controlled access; Abstraction exposes only essential behavior contracts while hiding implementation complexity.",
      "Inheritance models 'IS-A' code/contract reuse; Polymorphism lets one shared interface execute distinct subtype behaviors at runtime.",
      "Good OO design aims for High Cohesion (each class has one focused responsibility) and Low Coupling (classes depend on narrow abstractions rather than concrete internals)."
    ]
  },
  {
    "id": "oops-mod-2",
    "title": "Classes, Objects & Memory Lifecycle",
    "levelTier": "beginner",
    "durationMinutes": 14,
    "sourceId": "oracle-java-docs",
    "overview": "Class blueprint vs object instance, Stack frames (local primitives and object references) vs Heap objects, the implicit `this`/`self` pointer, pass-by-value semantics of references, and `static` class members vs instance members.",
    "diagram": "[Stack Frame]: userRef (ptr 0x4A20) --------> [Heap Object: User { id=42, name=\"Ada\" }]\n[Class/Method Area]: static userCount = 1, method bytecode",
    "keyPoints": [
      "Local variables and object references live on the thread's Stack, while dynamically allocated object instances live on the shared Heap (in Java/Python/C#; C++ lets you allocate objects on either Stack or Heap).",
      "Java and Python pass object references by value: mutating the object's fields via the parameter affects the caller's object, whereas reassigning the parameter variable inside the method does not.",
      "`static` fields and methods belong to the class itself (shared across all instances and usable without creating an object), so static methods cannot access `this` or instance state directly."
    ]
  },
  {
    "id": "oops-mod-3",
    "title": "Constructors, Destructors & RAII",
    "levelTier": "beginner",
    "durationMinutes": 14,
    "sourceId": "cppreference-oop",
    "overview": "Default, parameterized, and copy constructors; constructor chaining (`this()` / `super()`); shallow copy vs deep copy traps; C++ destructors and RAII (Resource Acquisition Is Initialization) vs Garbage Collection (`try-with-resources`).",
    "diagram": "Shallow Copy: ObjA.arr_ptr == ObjB.arr_ptr (shared heap mutation / double-free risk!)\nDeep Copy:    ObjA.arr_ptr -> [1,2] | ObjB.arr_ptr -> [1,2] (independent buffers)",
    "keyPoints": [
      "A shallow copy copies primitive values and pointer/reference addresses (so mutating a nested mutable list affects both copies), whereas a deep copy clones nested mutable objects recursively.",
      "RAII (C++/Rust) ties resource ownership (files, locks, sockets) to deterministic stack object lifetimes so destructors release resources automatically even when exceptions unwind the stack.",
      "Garbage-collected languages (Java/Python/Go) reclaim memory automatically, yet still require explicit deterministic closing (`try-with-resources` / `with`) for OS file handles, DB connections, and locks."
    ]
  },
  {
    "id": "oops-mod-4",
    "title": "Encapsulation, Access Modifiers & Immutability",
    "levelTier": "beginner",
    "durationMinutes": 14,
    "sourceId": "effective-java-3e",
    "overview": "Protecting class invariants with access modifiers (`private`, `protected`, package-private, `public`), why public mutable fields break encapsulation, defensive copying of mutable inputs/outputs, and designing immutable value objects (like Java `String` / `record`).",
    "diagram": "Immutable Class Rules:\n1. `final` class (no subclass mutation) | 2. `private final` fields | 3. No setters | 4. Defensive copy mutable args/getters",
    "keyPoints": [
      "Encapsulation is not just wrapping fields in blind getters/setters—it means enforcing class invariants (e.g., `withdraw()` rejecting negative amounts) instead of exposing raw mutable state.",
      "Returning a direct reference to an internal mutable `Date` or `List` breaks encapsulation; return an unmodifiable view or a defensive copy.",
      "Immutable objects (`final` class, `private final` fields, defensive copies) are inherently thread-safe, safe as `HashMap` keys, and eliminate aliasing bugs."
    ]
  },
  {
    "id": "oops-mod-5",
    "title": "Object Relationships: Association, Aggregation & Composition",
    "levelTier": "beginner",
    "durationMinutes": 14,
    "sourceId": "gof-design-patterns",
    "overview": "Distinguishing IS-A (Inheritance) from HAS-A (Association, Aggregation, Composition), ownership lifetimes (shared vs exclusive), Dependency (USES-A), and why 'Favor Composition over Inheritance' prevents rigid hierarchies.",
    "diagram": "Association (Student <-> Course): Independent lifecycles\nAggregation (Team ◇-- Player): Weak HAS-A; Player survives Team\nComposition (House ◆-- Room): Strong HAS-A; Room dies with House",
    "keyPoints": [
      "Aggregation represents a loose 'HAS-A' relationship where parts can exist independently (Department and Professor), whereas Composition is strict ownership where the child's lifetime depends on the parent (Order and OrderLineItems).",
      "Inheritance couples subclasses tightly to parent implementation details at compile time; Composition lets an object swap collaborators dynamically at runtime via interfaces.",
      "Use Inheritance only for genuine, invariant 'IS-A' behavioral specialization—reach for Composition when you simply want to reuse or mix capabilities."
    ]
  },
  {
    "id": "oops-mod-6",
    "title": "Inheritance, Method Resolution & Diamond Problem",
    "levelTier": "intermediate",
    "durationMinutes": 16,
    "sourceId": "oracle-java-docs",
    "overview": "Single, multilevel, and hierarchical inheritance; `super` constructor/method dispatch; the Diamond Problem in multiple inheritance; how C++ (`virtual` base classes), Java (interfaces + explicit `Interface.super.m()`), and Python (C3 Linearization MRO) resolve ambiguity; and the Fragile Base Class problem.",
    "diagram": "      [Base: Device]\n      /            \\\n[Printer]        [Scanner]\n      \\            /\n     [Copier (Diamond)]\nC++: virtual inheritance | Java: single class + multiple interfaces | Python: C3 MRO",
    "keyPoints": [
      "The Diamond Problem arises when class `D` inherits from `B` and `C`, both inheriting from `A`—causing ambiguity over which `A` state or overridden method `D` gets.",
      "Java avoids state-diamond ambiguity by forbidding multiple class inheritance while allowing multiple interfaces (requiring explicit `InterfaceA.super.foo()` if two interfaces provide conflicting `default` methods).",
      "C++ resolves duplicate base subobjects via `virtual` inheritance, while Python resolves method lookup deterministically using C3 Linearization (MRO)."
    ]
  },
  {
    "id": "oops-mod-7",
    "title": "Compile-Time vs Runtime Polymorphism & vtables",
    "levelTier": "intermediate",
    "durationMinutes": 16,
    "sourceId": "cppreference-oop",
    "overview": "Method Overloading (static/compile-time binding) vs Method Overriding (dynamic/runtime binding), why return type alone cannot overload, vtable and vptr memory dispatch mechanics, static/private/final binding, and why C++ base destructors must be `virtual`.",
    "diagram": "[Obj on Heap: vptr] ---> [SubClass vtable: speak() -> SubClass::speak]\nBase* p = new SubClass(); p->speak(); // Looks up vptr -> vtable[speak] at runtime",
    "keyPoints": [
      "Overloading shares a method name with different parameter types/counts (resolved at compile time); Overriding redefines an inherited method with the same signature (resolved dynamically at runtime via the object's `vtable`).",
      "Static, `private`, and `final` methods (and fields!) are statically bound at compile time and cannot be polymorphically overridden.",
      "In C++, deleting a derived object through a `Base*` pointer without a `virtual` destructor triggers undefined behavior and leaks derived resources because only `~Base()` runs."
    ]
  },
  {
    "id": "oops-mod-8",
    "title": "Abstraction: Abstract Classes vs Interfaces",
    "levelTier": "intermediate",
    "durationMinutes": 15,
    "sourceId": "oracle-java-docs",
    "overview": "Separating 'what' an object does from 'how' it does it; Abstract Classes (partial implementation, instance state, constructors) vs Interfaces (capability contracts, multiple inheritance of type, Java 8+ `default`/`static` methods, functional interfaces & lambdas).",
    "diagram": "Abstract Class: Shared identity + instance state + constructor (Single inheritance IS-A)\nInterface: Capability contract + multiple inheritance (CAN-DO / Plug-in behavior)",
    "keyPoints": [
      "Abstract classes can hold mutable instance fields, constructors, and protected helpers for closely related subclasses; interfaces define behavioral contracts across unrelated class hierarchies.",
      "Java 8+ `default` interface methods allow evolving existing interfaces (like `List.sort`) without breaking every implementing class, while still avoiding mutable instance state.",
      "Functional interfaces (SAM — Single Abstract Method, like `Comparator` or `Predicate`) bridge OOP contracts cleanly with lambda expressions."
    ]
  },
  {
    "id": "oops-mod-9",
    "title": "Generics, Type Bounds & Object Equality Contracts",
    "levelTier": "intermediate",
    "durationMinutes": 16,
    "sourceId": "effective-java-3e",
    "overview": "Parameterized types for compile-time safety, Java Type Erasure vs C++ Template Monomorphization, bounded wildcards (`? extends T` Producer / `? super T` Consumer — PECS), `equals()` & `hashCode()` contract, and `Comparable` vs `Comparator`.",
    "diagram": "PECS Rule: Producer Extends (`List<? extends Number>` -> read safely)\n           Consumer Super   (`List<? super Integer>` -> write safely)\nequals() == true  ===>  MUST have identical hashCode()!",
    "keyPoints": [
      "Java Generics use Type Erasure (one compiled class, runtime bounds erased, zero primitive generics without boxing), whereas C++ Templates stamp out specialized machine code per type (zero runtime boxing, larger binary).",
      "Invariance means `List<Dog>` is NOT a `List<Animal>` (otherwise you could insert a `Cat` into a `Dog` list); use `? extends` to read (Producer) and `? super` to write (Consumer).",
      "Overriding `equals()` without overriding `hashCode()` breaks `HashMap` and `HashSet`: equal objects MUST produce identical hash codes."
    ]
  },
  {
    "id": "oops-mod-10",
    "title": "Exception Handling, Resource Safety & Defensive Design",
    "levelTier": "intermediate",
    "durationMinutes": 14,
    "sourceId": "oracle-java-docs",
    "overview": "Checked vs Unchecked exceptions, call-stack unwinding, `try-catch-finally` vs `try-with-resources` (`AutoCloseable`) and suppressed exceptions, designing custom domain exceptions, and avoiding exception anti-patterns.",
    "diagram": "try (Connection c = pool.get()) { ... }\n  -> Automatically invokes c.close() in reverse declaration order even if body throws!",
    "keyPoints": [
      "Use Checked exceptions for recoverable external conditions callers should explicitly handle (or wrap cleanly at boundaries), and Unchecked (`RuntimeException`) for programming bugs (`IllegalArgumentException`, `NullPointerException`).",
      "`try-with-resources` (Java) and `with` (Python) guarantee deterministic resource cleanup without losing the primary exception when `close()` also throws (attaching it as a suppressed exception).",
      "Never swallow exceptions with empty `catch {}` blocks or use exceptions for normal loop control flow."
    ]
  },
  {
    "id": "oops-mod-11",
    "title": "SOLID Principles (SRP, OCP, LSP, ISP, DIP)",
    "levelTier": "advanced",
    "durationMinutes": 18,
    "sourceId": "martin-clean-architecture",
    "overview": "Deep dive into the 5 SOLID principles for evolvable OOP: Single Responsibility (one actor/reason to change), Open/Closed (extend via abstractions without editing core dispatch), Liskov Substitution (behavioral subtyping invariants, Square-Rectangle trap), Interface Segregation, and Dependency Inversion.",
    "diagram": "High-Level Policy (OrderService) ---> [<<interface>> PaymentGateway] <--- Low-Level Detail (StripeGateway)\nDependency Inversion: Both high-level and low-level modules depend on the abstraction!",
    "keyPoints": [
      "Liskov Substitution (LSP) requires subtypes to honor base preconditions, postconditions, and invariants (a mutable `Square` inheriting from `Rectangle` violates `setWidth`/`setHeight` independence).",
      "Interface Segregation (ISP) splits fat god-interfaces into focused role interfaces so callers aren't forced to implement dummy `UnsupportedOperationException` stubs.",
      "Dependency Inversion (DIP) decouples business logic from concrete databases or third-party SDKs by having both depend on abstractions injected via constructors (Dependency Injection)."
    ]
  },
  {
    "id": "oops-mod-12",
    "title": "Creational Design Patterns (Singleton, Factory, Builder)",
    "levelTier": "advanced",
    "durationMinutes": 16,
    "sourceId": "gof-design-patterns",
    "overview": "Managing object creation cleanly: thread-safe Singleton (Enum, Bill Pugh static holder, Double-Checked Locking with `volatile`) and its testability pitfalls; Simple Factory vs Factory Method vs Abstract Factory; and Builder for immutable objects with many optional parameters.",
    "diagram": "Builder: new HttpRequest.Builder(url).timeoutMs(500).retry(3).build()\nFactory Method: Creator.createTransport() -> Truck | Ship (decouples caller from concrete class)",
    "keyPoints": [
      "Double-Checked Locking in Java/C++ requires `volatile` (`std::atomic`) to prevent instruction reordering from exposing a partially constructed object reference.",
      "Use `enum` Singleton (in Java) or Dependency-Injected single-instance beans rather than global static `getInstance()` calls that hide dependencies and hamper unit testing.",
      "Builder eliminates telescoping constructor overloads and creates validated immutable objects step by step; Abstract Factory creates families of compatible objects (e.g., Dark vs Light UI kits)."
    ]
  },
  {
    "id": "oops-mod-13",
    "title": "Structural Design Patterns (Adapter, Decorator, Proxy, Facade)",
    "levelTier": "advanced",
    "durationMinutes": 16,
    "sourceId": "gof-design-patterns",
    "overview": "Composing objects cleanly at structural boundaries: Adapter (converting incompatible interfaces), Decorator (stacking dynamic behaviors at runtime without subclass explosion), Proxy (access control, caching, lazy init, RPC stubs), and Facade (simplifying complex subsystems).",
    "diagram": "Decorator: [EncryptionStream( [BufferedStream( [FileStream] )] )]  (Same interface, stacked runtime behavior)\nAdapter:   [Client] -> [Target Interface] -> [Adapter] -> [Incompatible Legacy Class]",
    "keyPoints": [
      "Adapter changes an existing incompatible interface to match what the client expects; Decorator preserves the same interface while dynamically layering extra behavior (like Java `BufferedInputStream` wrapping `FileInputStream`).",
      "Proxy also shares the same interface as the real subject, yet controls access, lazy-loads heavy objects, caches results, or enforces rate limits.",
      "Facade provides a unified, simpler entry point over a tangled multi-class subsystem without restricting advanced callers from using underlying classes."
    ]
  },
  {
    "id": "oops-mod-14",
    "title": "Behavioral Design Patterns (Strategy, Observer, Command, State)",
    "levelTier": "advanced",
    "durationMinutes": 16,
    "sourceId": "gof-design-patterns",
    "overview": "Coordinating runtime behavior and communication: Strategy (swappable algorithms replacing `if/else` chains), Observer (decoupled 1-to-N event notifications and listener memory leaks), Command (encapsulating actions for undo/redo and queues), and State (clean state-machine transitions).",
    "diagram": "Strategy: [CheckoutContext] --uses--> [<<interface>> PricingStrategy] (Regular | VipDiscount | Surge)\nObserver: [Subject] --notifies--> [Observer1, Observer2, ...]",
    "keyPoints": [
      "Strategy and State look structurally similar (delegation via interface), yet Strategy swaps algorithms chosen by the client while State transitions encapsulate object lifecycle rules internally.",
      "Observer decouples event producers from subscribers, though forgotten subscriptions cause the 'Lapsed Listener' memory leak unless unsubscribed or held via weak references.",
      "Command turns method invocations into first-class objects holding parameters, enabling undo/redo stacks, macro recording, and async task queues."
    ]
  },
  {
    "id": "oops-mod-15",
    "title": "Object-Oriented Low-Level Design (LLD) & Concurrency Safety",
    "levelTier": "advanced",
    "durationMinutes": 18,
    "sourceId": "martin-clean-architecture",
    "overview": "Applying OOP end-to-end in SDE machine-coding / LLD interviews (Parking Lot, Rate Limiter, LRU Cache, Elevator): clarifying requirements, identifying core entities/interfaces, enforcing DRY/KISS/YAGNI and Law of Demeter, and making objects thread-safe.",
    "diagram": "LLD Flow: [Clarify Scope] -> [Core Entities & State] -> [Interfaces & Patterns (Strategy/Factory)] -> [Thread Safety & Edge Cases]",
    "keyPoints": [
      "Follow the Law of Demeter ('talk to friends, not strangers': avoid `a.getB().getC().doSomething()` chains) and 'Tell, Don't Ask' by placing behavior next to the data it owns.",
      "Prefer clean, extensible interfaces where variation actually exists (Strategy for parking fee rules or eviction policies) rather than over-engineering speculative patterns (YAGNI).",
      "For concurrent LLD (LRU Cache, Ticket Booking, Rate Limiter), protect multi-step object invariants with fine-grained locks, lock-ordering, immutable snapshots, or concurrent collections."
    ]
  }
];
