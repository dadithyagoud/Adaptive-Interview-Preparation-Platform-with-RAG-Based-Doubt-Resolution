/**
 * Synchronized granular knowledge base chunks for PrepAI.
 * Mirrors backend/src/main/resources/data/knowledge_chunks.json (OS + DBMS + CN + OOPs).
 */
export const knowledgeBase = [
  {
    "id": "os-mod-1-core",
    "subject": "os",
    "topicId": "os-mod-1",
    "topic": "Operating System Basics & Architecture",
    "section": "OS Module 1",
    "title": "Operating System Basics & Architecture",
    "content": "An Operating System (OS) is the core system software that sits between computer hardware and user applications. It manages hardware resources (CPU, memory, disk, I/O) fairly across running programs and provides clean, safe APIs so apps do not have to talk to hardware directly.\n\nKey Points:\n• Dual-mode execution isolates untrusted applications (user mode) from privileged hardware operations (kernel mode) so one buggy app cannot crash the machine.\n• A hardware timer interrupt guarantees the OS regains CPU control even if a user program enters an infinite loop.\n• Monolithic kernels (Linux) run core subsystems in kernel space for speed; microkernels (QNX, seL4) isolate drivers in user space for fault containment at the cost of extra IPC.",
    "keyConcepts": [
      "operating system basics & architecture",
      "dual-mode execution isolates untrusted applications (user mode) from privileged hardware operations (kernel mode) so one buggy app cannot crash the machine.",
      "a hardware timer interrupt guarantees the os regains cpu control even if a user program enters an infinite loop.",
      "monolithic kernels (linux) run core subsystems in kernel space for speed; microkernels (qnx, sel4) isolate drivers in user space for fault containment at the cost of extra ipc."
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-1-compare",
    "subject": "os",
    "topicId": "os-mod-1",
    "topic": "Operating System Basics & Architecture",
    "section": "OS Module 1 · Trade-offs",
    "title": "Monolithic vs Microkernel vs Hybrid Kernels & Traps vs Interrupts",
    "content": "Monolithic kernels (Linux) run scheduling, VFS, IPC, and drivers in one shared kernel address space for fast direct calls, whereas microkernels (QNX, seL4) isolate drivers in user-space servers for fault containment at the cost of extra IPC copies. Traps/exceptions are synchronous events from executing code (syscalls, page faults, divide-by-zero), while hardware interrupts are asynchronous external signals (timer ticks, disk/NIC IRQs).",
    "keyConcepts": [
      "monolithic kernel",
      "microkernel",
      "hybrid kernel",
      "dual mode",
      "user mode",
      "kernel mode",
      "trap",
      "interrupt",
      "docker container",
      "hypervisor"
    ],
    "interviewQuestions": [],
    "sourceId": "tanenbaum-mos-4e"
  },
  {
    "id": "os-mod-1-qa",
    "subject": "os",
    "topicId": "os-mod-1",
    "topic": "Operating System Basics & Architecture",
    "section": "OS Module 1 · Interview Q&A",
    "title": "Operating System Basics & Architecture — High-Yield Interview Q&A",
    "content": "Q: Why do modern operating systems separate execution into User Mode and Kernel Mode?\nA: To prevent faulty or malicious user programs from directly accessing hardware or corrupting other processes — Dual-mode execution restricts privileged hardware operations (like modifying page tables or disabling interrupts) to Kernel Mode so user-space bugs cannot bring down the entire system.\n\nQ: What is the key architectural trade-off between a Monolithic kernel (like Linux) and a Microkernel (like QNX)?\nA: Monolithic kernels run subsystems in kernel space for speed, whereas microkernels isolate drivers in user space for fault containment at higher IPC cost — In a microkernel, a crashing driver only restarts a user-space server, but frequent IPC message passing between user servers adds overhead compared to direct function calls inside a monolithic kernel.\n\nQ: In production backends, why can excessive system calls severely degrade throughput even when CPU utilization looks moderate?\nA: Each system call forces a user-kernel mode switch, kernel stack setup, validation, and potential CPU cache/speculation penalties — Mode switches and hardware security mitigations add hundreds to thousands of CPU cycles per syscall, plus cache pollution—this is why batching, buffering, and io_uring matter.",
    "keyConcepts": [
      "why do modern operating systems separate execution into user mode and kernel mode?",
      "what is the key architectural trade-off between a monolithic kernel (like linux) and a microkernel (like qnx)?",
      "in production backends, why can excessive system calls severely degrade throughput even when cpu utilization looks moderate?"
    ],
    "interviewQuestions": [
      "Why do modern operating systems separate execution into User Mode and Kernel Mode?",
      "What is the key architectural trade-off between a Monolithic kernel (like Linux) and a Microkernel (like QNX)?",
      "In production backends, why can excessive system calls severely degrade throughput even when CPU utilization looks moderate?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "os-mod-2-core",
    "subject": "os",
    "topicId": "os-mod-2",
    "topic": "System Calls & Process API",
    "section": "OS Module 2",
    "title": "System Calls & Process API",
    "content": "A system call is the controlled interface user programs use to request privileged services from the OS kernel—such as creating processes (`fork`, `exec`), reading/writing files, or allocating memory (`mmap`). Because user apps cannot access hardware directly, a system call safely switches the CPU into Kernel Mode, runs the requested operation, and returns the result.\n\nKey Points:\n• Buffered library calls like printf() batch data in user space before calling write() to avoid expensive user-kernel mode transitions on every byte.\n• fork() duplicates the process and returns 0 to the child and the child's PID to the parent; exec() replaces the current address space with a new program.\n• Copy-on-Write (COW) lets parent and child share physical pages read-only after fork(), copying a page only when either process writes to it.",
    "keyConcepts": [
      "system calls & process api",
      "buffered library calls like printf() batch data in user space before calling write() to avoid expensive user-kernel mode transitions on every byte.",
      "fork() duplicates the process and returns 0 to the child and the child's pid to the parent; exec() replaces the current address space with a new program.",
      "copy-on-write (cow) lets parent and child share physical pages read-only after fork(), copying a page only when either process writes to it."
    ],
    "interviewQuestions": [],
    "sourceId": "linux-man-pages"
  },
  {
    "id": "os-mod-2-compare",
    "subject": "os",
    "topicId": "os-mod-2",
    "topic": "System Calls & Process API",
    "section": "OS Module 2 · Trade-offs",
    "title": "fork(), execve(), waitpid(), Copy-on-Write (COW) & printf vs write",
    "content": "fork() creates a child process (returning child PID to parent, 0 to child); execve() replaces the calling process image while keeping the same PID; waitpid() reaps the exited child. Copy-on-Write shares physical pages read-only after fork() and duplicates a 4 KB page only on write—making fork()+exec() cheap, though write-heavy workloads like Redis BGSAVE still copy mutated pages. printf() buffers in user space to batch expensive write() syscalls.",
    "keyConcepts": [
      "fork",
      "exec",
      "execve",
      "wait",
      "waitpid",
      "copy on write",
      "cow",
      "mmap",
      "printf",
      "write",
      "dup2",
      "sigpipe",
      "eintr",
      "_exit"
    ],
    "interviewQuestions": [],
    "sourceId": "linux-man-pages"
  },
  {
    "id": "os-mod-2-qa",
    "subject": "os",
    "topicId": "os-mod-2",
    "topic": "System Calls & Process API",
    "section": "OS Module 2 · Interview Q&A",
    "title": "System Calls & Process API — High-Yield Interview Q&A",
    "content": "Q: In POSIX systems, what does fork() return to the parent process vs the newly created child process?\nA: The child PID (> 0) to the parent, and 0 to the child (or -1 on error) — fork() returns the child PID to the parent (so the parent can track/wait on it) and 0 to the child (which can call getpid()/getppid() if needed).\n\nQ: Why is printf() in C a library call rather than a direct system call, and how does that affect performance?\nA: printf() formats strings and buffers output in user space, invoking write() only on buffer flush or newline, reducing expensive kernel syscalls — User-space buffering in stdio batches many small prints into fewer write() syscalls, dramatically cutting mode-switch overhead.\n\nQ: When Redis triggers `BGSAVE` (forking a child to snapshot a 16 GB in-memory dataset while the parent continues serving writes), what causes memory usage to spike?\nA: Copy-on-Write duplicates every 4 KB page modified by the parent during the snapshot, potentially doubling RAM usage under heavy write traffic — Initially fork() shares pages via COW, but every write by the parent to a shared page triggers a page fault and copies that 4 KB page, making write-heavy workloads memory-intensive during snapshots.",
    "keyConcepts": [
      "in posix systems, what does fork() return to the parent process vs the newly created child process?",
      "why is printf() in c a library call rather than a direct system call, and how does that affect performance?",
      "when redis triggers `bgsave` (forking a child to snapshot a 16 gb in-memory dataset while the parent continues serving writes), what causes memory usage to spike?"
    ],
    "interviewQuestions": [
      "In POSIX systems, what does fork() return to the parent process vs the newly created child process?",
      "Why is printf() in C a library call rather than a direct system call, and how does that affect performance?",
      "When Redis triggers `BGSAVE` (forking a child to snapshot a 16 GB in-memory dataset while the parent continues serving writes), what causes memory usage to spike?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "os-mod-3-core",
    "subject": "os",
    "topicId": "os-mod-3",
    "topic": "Processes & Process States",
    "section": "OS Module 3",
    "title": "Processes & Process States",
    "content": "A process is a running instance of a program, owning its own isolated memory (code, globals, heap, stack) and OS resources. As it runs, a process transitions through states like New, Ready (waiting for CPU), Running, Waiting/Blocked (waiting on I/O or a lock), and Terminated.\n\nKey Points:\n• Running -> Waiting is voluntary (blocking on disk/network I/O or a lock), whereas Running -> Ready is involuntary (timer quantum expiry or higher-priority preemption).\n• A Zombie process has exited but keeps a process table entry until its parent calls wait()/waitpid(); kill -9 cannot kill an already-dead zombie.\n• An Orphan process is still running after its parent dies and is automatically adopted by PID 1 (init/systemd), which reaps it when it exits.",
    "keyConcepts": [
      "processes & process states",
      "running -> waiting is voluntary (blocking on disk/network i/o or a lock), whereas running -> ready is involuntary (timer quantum expiry or higher-priority preemption).",
      "a zombie process has exited but keeps a process table entry until its parent calls wait()/waitpid(); kill -9 cannot kill an already-dead zombie.",
      "an orphan process is still running after its parent dies and is automatically adopted by pid 1 (init/systemd), which reaps it when it exits."
    ],
    "interviewQuestions": [],
    "sourceId": "silberschatz-osc-10e"
  },
  {
    "id": "os-mod-3-compare",
    "subject": "os",
    "topicId": "os-mod-3",
    "topic": "Processes & Process States",
    "section": "OS Module 3 · Trade-offs",
    "title": "Process States, Zombie vs Orphan Processes & Memory Segments",
    "content": "Running -> Waiting is voluntary (blocking on I/O or a lock), whereas Running -> Ready is involuntary (timer preemption). A Zombie process has exited but stays in the process table until its parent calls wait()/waitpid() (kill -9 cannot kill an already-dead zombie; reap via parent or kill parent). An Orphan still runs after its parent dies and is adopted by PID 1 (init/systemd). Linux state D is uninterruptible I/O sleep (ignores SIGKILL until hardware returns). Process memory places Heap (growing up) and Stack (growing down) at opposite ends, with zeroed BSS for uninitialized globals.",
    "keyConcepts": [
      "process states",
      "zombie",
      "orphan",
      "ready",
      "running",
      "waiting",
      "blocked",
      "uninterruptible sleep",
      "state d",
      "heap",
      "stack",
      "bss",
      "pid 1"
    ],
    "interviewQuestions": [],
    "sourceId": "silberschatz-osc-10e"
  },
  {
    "id": "os-mod-3-qa",
    "subject": "os",
    "topicId": "os-mod-3",
    "topic": "Processes & Process States",
    "section": "OS Module 3 · Interview Q&A",
    "title": "Processes & Process States — High-Yield Interview Q&A",
    "content": "Q: What is the core difference between a Program and a Process?\nA: A program is a passive executable file on disk; a process is an active instance of that program in execution with its own memory and OS resources — Multiple independent processes can be created from the exact same executable program on disk, each owning its own virtual address space, stack, heap, and open files.\n\nQ: Why does running `kill -9 <pid>` fail to remove a Zombie (`Z`) process?\nA: A zombie process is already dead and no longer executes instructions or handles signals; only reaping by its parent (or killing the parent) removes the entry — You cannot kill what is already dead. To clear a zombie, the parent must call wait()/waitpid(), or the parent itself must be terminated so PID 1 adopts and reaps the zombie.\n\nQ: If a long-running backend server spawns worker processes with `fork()` and forgets to call `waitpid()`, what production failure eventually happens even though zombies use 0 bytes of user RAM?\nA: The kernel process table / PID space (`pid_max`) fills up, causing future `fork()` or SSH logins to fail with `EAGAIN` — Leaked zombies exhaust the finite PID table (`ulimit -u` / `kernel.pid_max`), blocking new process or thread creation across the user or host.",
    "keyConcepts": [
      "what is the core difference between a program and a process?",
      "why does running `kill -9 <pid>` fail to remove a zombie (`z`) process?",
      "if a long-running backend server spawns worker processes with `fork()` and forgets to call `waitpid()`, what production failure eventually happens even though zombies use 0 bytes of user ram?"
    ],
    "interviewQuestions": [
      "What is the core difference between a Program and a Process?",
      "Why does running `kill -9 <pid>` fail to remove a Zombie (`Z`) process?",
      "If a long-running backend server spawns worker processes with `fork()` and forgets to call `waitpid()`, what production failure eventually happens even though zombies use 0 bytes of user RAM?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "os-mod-4-core",
    "subject": "os",
    "topicId": "os-mod-4",
    "topic": "Process Control Block (PCB) & Context Switching",
    "section": "OS Module 4",
    "title": "Process Control Block (PCB) & Context Switching",
    "content": "A Process Control Block (PCB) is the kernel data structure that stores everything needed to pause and resume a process—including its PID, state, Program Counter, CPU registers, memory map, and open files. Context switching is the act of saving the current process state to its PCB and loading the next scheduled process state.\n\nKey Points:\n• A PCB stores PID, state, Program Counter, CPU registers, memory mapping pointer, open file descriptor table, and scheduling metadata.\n• Context switching does zero useful application work; its largest hidden cost is cold CPU caches and TLB misses when switching address spaces.\n• Switching between two threads of the same process is much faster because they share the same virtual address space and page tables.",
    "keyConcepts": [
      "process control block (pcb) & context switching",
      "a pcb stores pid, state, program counter, cpu registers, memory mapping pointer, open file descriptor table, and scheduling metadata.",
      "context switching does zero useful application work; its largest hidden cost is cold cpu caches and tlb misses when switching address spaces.",
      "switching between two threads of the same process is much faster because they share the same virtual address space and page tables."
    ],
    "interviewQuestions": [],
    "sourceId": "silberschatz-osc-10e"
  },
  {
    "id": "os-mod-4-compare",
    "subject": "os",
    "topicId": "os-mod-4",
    "topic": "Process Control Block (PCB) & Context Switching",
    "section": "OS Module 4 · Trade-offs",
    "title": "Context Switch Overhead & Thread vs Process Switching",
    "content": "A PCB (Linux task_struct) stores PID, state, Program Counter, registers, memory map pointer, and open FD table. Context switch overhead has a small direct cost (saving/restoring registers) and a much larger indirect cost (cold L1/L2 CPU caches and TLB misses). Switching between sibling threads of the same process is faster than switching processes because threads share the same virtual address space and page tables, preserving TLB entries.",
    "keyConcepts": [
      "pcb",
      "task_struct",
      "context switch",
      "thread switch",
      "process switch",
      "tlb",
      "cache pollution",
      "direct cost",
      "indirect cost",
      "file descriptor"
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-4-qa",
    "subject": "os",
    "topicId": "os-mod-4",
    "topic": "Process Control Block (PCB) & Context Switching",
    "section": "OS Module 4 · Interview Q&A",
    "title": "Process Control Block (PCB) & Context Switching — High-Yield Interview Q&A",
    "content": "Q: Which of the following is stored inside a Process Control Block (PCB)?\nA: Process ID, process state, Program Counter, CPU registers, memory mapping pointer, and open file descriptors — The PCB (Linux `task_struct`) holds all kernel metadata needed to pause a process and resume it later exactly where it left off.\n\nQ: Why is switching between two threads of the SAME process significantly faster than switching between two different processes?\nA: Threads share the same virtual address space and page tables, avoiding address-space swaps and TLB invalidation — Both thread and process switches save/restore CPU registers, but sibling threads share the same memory map, preserving TLB entries and reducing cache disruption.\n\nQ: Why can spawning 10,000 OS threads in a traditional thread-per-connection server cause severe latency degradation even if most threads are idle?\nA: Each OS thread consumes kernel stack/task memory, user stack virtual/committed memory, and inflates scheduler queue management and cache thrashing on wakeups — High thread counts increase memory footprint and scheduler/context-switch overhead, motivating event loops (`epoll`) and lightweight user-space coroutines/goroutines.",
    "keyConcepts": [
      "which of the following is stored inside a process control block (pcb)?",
      "why is switching between two threads of the same process significantly faster than switching between two different processes?",
      "why can spawning 10,000 os threads in a traditional thread-per-connection server cause severe latency degradation even if most threads are idle?"
    ],
    "interviewQuestions": [
      "Which of the following is stored inside a Process Control Block (PCB)?",
      "Why is switching between two threads of the SAME process significantly faster than switching between two different processes?",
      "Why can spawning 10,000 OS threads in a traditional thread-per-connection server cause severe latency degradation even if most threads are idle?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "os-mod-5-core",
    "subject": "os",
    "topicId": "os-mod-5",
    "topic": "Threads & Multithreading",
    "section": "OS Module 5",
    "title": "Threads & Multithreading",
    "content": "A thread is the smallest unit of CPU execution inside a process. Multiple threads in the same process share the same code, heap, globals, and open files, while each thread keeps its own private call stack, registers, and Program Counter—making thread creation and switching much faster than processes.\n\nKey Points:\n• Sibling threads share heap, globals, code, and open FDs, but each thread must have its own call stack, registers, and Program Counter.\n• In pure User-Level Threads (N:1), one blocking syscall blocks the whole process and threads cannot run across multiple CPU cores; modern OSes use 1:1 kernel threads or M:N schedulers (e.g., Go).\n• Thread pools bound memory usage and amortize thread creation overhead, while false sharing happens when threads on different cores mutate unrelated variables on the same CPU cache line.",
    "keyConcepts": [
      "threads & multithreading",
      "sibling threads share heap, globals, code, and open fds, but each thread must have its own call stack, registers, and program counter.",
      "in pure user-level threads (n:1), one blocking syscall blocks the whole process and threads cannot run across multiple cpu cores; modern oses use 1:1 kernel threads or m:n schedulers (e.g., go).",
      "thread pools bound memory usage and amortize thread creation overhead, while false sharing happens when threads on different cores mutate unrelated variables on the same cpu cache line."
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-5-compare",
    "subject": "os",
    "topicId": "os-mod-5",
    "topic": "Threads & Multithreading",
    "section": "OS Module 5 · Trade-offs",
    "title": "User-Level vs Kernel-Level Threads, 1:1 / M:N Models & False Sharing",
    "content": "Threads share code, globals, heap, and open FDs, but each keeps a private stack, registers, Program Counter, and TLS. Pure User-Level Threads (N:1) stall the whole process on any blocking syscall and cannot span CPU cores. Linux uses 1:1 kernel threads (NPTL), while M:N runtimes (Go goroutines) multiplex many lightweight tasks over N OS threads. Thread pools bound memory/creation overhead; False Sharing happens when cores mutate independent variables on the same 64-byte cache line.",
    "keyConcepts": [
      "user level threads",
      "kernel level threads",
      "1:1",
      "n:1",
      "m:n",
      "goroutines",
      "thread pool",
      "concurrency vs parallelism",
      "false sharing",
      "amdahl",
      "tls"
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-5-qa",
    "subject": "os",
    "topicId": "os-mod-5",
    "topic": "Threads & Multithreading",
    "section": "OS Module 5 · Interview Q&A",
    "title": "Threads & Multithreading — High-Yield Interview Q&A",
    "content": "Q: Which resources are SHARED among threads belonging to the same process?\nA: Code segment, global/static data, heap memory, and open file descriptors — Sibling threads share the process virtual address space (code, globals, heap) and open FDs, enabling fast zero-IPC data sharing—at the cost of needing synchronization.\n\nQ: What is the critical limitation of pure User-Level Threads (N:1 model) when one thread executes a blocking `read()` system call?\nA: Because the kernel only sees one process/thread, the kernel blocks the ENTIRE process, stalling all other user-level threads — In an N:1 user-space threading model, the kernel is unaware of user threads, so any blocking syscall stalls the single underlying kernel thread—and user threads cannot span multiple CPU cores.\n\nQ: What is False Sharing in multi-threaded programs, and how do you fix it?\nA: Two threads modifying logically independent variables that reside on the same CPU cache line (e.g., 64 bytes), causing cache-line bouncing; fixed by padding/aligning fields to cache-line boundaries — CPU cache coherency tracks ownership at cache-line granularity (typically 64 bytes). Adjacent counters updated on different cores invalidate each other's cache line repeatedly.",
    "keyConcepts": [
      "which resources are shared among threads belonging to the same process?",
      "what is the critical limitation of pure user-level threads (n:1 model) when one thread executes a blocking `read()` system call?",
      "what is false sharing in multi-threaded programs, and how do you fix it?"
    ],
    "interviewQuestions": [
      "Which resources are SHARED among threads belonging to the same process?",
      "What is the critical limitation of pure User-Level Threads (N:1 model) when one thread executes a blocking `read()` system call?",
      "What is False Sharing in multi-threaded programs, and how do you fix it?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "os-mod-6-core",
    "subject": "os",
    "topicId": "os-mod-6",
    "topic": "Inter-Process Communication (IPC)",
    "section": "OS Module 6",
    "title": "Inter-Process Communication (IPC)",
    "content": "Inter-Process Communication (IPC) lets isolated processes exchange data and coordinate work because processes cannot read each other's memory directly. Common mechanisms include Shared Memory (fastest zero-copy RAM sharing), Pipes/FIFOs (byte streams), Message Queues, UNIX Domain Sockets, and Signals.\n\nKey Points:\n• Shared memory is the fastest IPC because data moves directly in RAM without kernel copying, but requires explicit synchronization (mutexes/semaphores).\n• Anonymous pipes work only between related processes (parent-child); named pipes (FIFOs) allow unrelated processes to communicate via a filesystem path.\n• UNIX domain sockets (AF_UNIX) skip TCP/IP routing and checksums, making local IPC roughly twice as fast as 127.0.0.1 TCP; SIGKILL (9) cannot be caught or ignored unlike SIGTERM (15).",
    "keyConcepts": [
      "inter-process communication (ipc)",
      "shared memory is the fastest ipc because data moves directly in ram without kernel copying, but requires explicit synchronization (mutexes/semaphores).",
      "anonymous pipes work only between related processes (parent-child); named pipes (fifos) allow unrelated processes to communicate via a filesystem path.",
      "unix domain sockets (af_unix) skip tcp/ip routing and checksums, making local ipc roughly twice as fast as 127.0.0.1 tcp; sigkill (9) cannot be caught or ignored unlike sigterm (15)."
    ],
    "interviewQuestions": [],
    "sourceId": "linux-man-pages"
  },
  {
    "id": "os-mod-6-compare",
    "subject": "os",
    "topicId": "os-mod-6",
    "topic": "Inter-Process Communication (IPC)",
    "section": "OS Module 6 · Trade-offs",
    "title": "Shared Memory vs Pipes vs Message Queues vs UNIX Domain Sockets",
    "content": "Shared Memory (shm_open/mmap) is the fastest local IPC because processes read/write shared RAM directly without kernel copying, but requires explicit mutex/semaphore sync. Anonymous pipes (pipe()) work only for related processes; Named pipes (mkfifo) connect unrelated processes by path. UNIX Domain Sockets (AF_UNIX) skip TCP/IP routing and checksums for ~2x faster local RPC and support FD passing (SCM_RIGHTS). SIGTERM (15) allows graceful shutdown; SIGKILL (9) terminates immediately.",
    "keyConcepts": [
      "ipc",
      "shared memory",
      "anonymous pipe",
      "named pipe",
      "fifo",
      "unix domain socket",
      "af_unix",
      "message queue",
      "sigterm",
      "sigkill",
      "sigpipe",
      "scm_rights"
    ],
    "interviewQuestions": [],
    "sourceId": "linux-man-pages"
  },
  {
    "id": "os-mod-6-qa",
    "subject": "os",
    "topicId": "os-mod-6",
    "topic": "Inter-Process Communication (IPC)",
    "section": "OS Module 6 · Interview Q&A",
    "title": "Inter-Process Communication (IPC) — High-Yield Interview Q&A",
    "content": "Q: Which IPC mechanism typically achieves the highest data-transfer throughput on a single machine, and why?\nA: Shared Memory, because once mapped, processes read and write RAM directly without copying data through the kernel on every transfer — Pipes, message queues, and sockets copy data user -> kernel -> user; shared memory maps identical physical frames into both processes for zero-copy transfer.\n\nQ: Why do local services (like PostgreSQL, Docker daemon, or Redis) often prefer UNIX Domain Sockets (`AF_UNIX`) over TCP loopback (`127.0.0.1`)?\nA: UNIX sockets bypass TCP/IP routing, packetization, and checksum overhead—delivering lower latency, higher throughput, and filesystem permission control — AF_UNIX stays purely inside local kernel socket buffers and even supports passing open file descriptors between processes (`SCM_RIGHTS`).\n\nQ: Why is calling non-async-signal-safe functions like `malloc()` or `printf()` inside a POSIX signal handler dangerous?\nA: A signal can interrupt the main thread while it already holds `malloc`'s internal lock; calling `malloc()` in the handler causes self-deadlock or heap corruption — Signal handlers interrupt execution asynchronously on the same thread stack; production handlers set a `volatile sig_atomic_t` flag or write 1 byte to a self-pipe (`signalfd` on Linux).",
    "keyConcepts": [
      "which ipc mechanism typically achieves the highest data-transfer throughput on a single machine, and why?",
      "why do local services (like postgresql, docker daemon, or redis) often prefer unix domain sockets (`af_unix`) over tcp loopback (`127.0.0.1`)?",
      "why is calling non-async-signal-safe functions like `malloc()` or `printf()` inside a posix signal handler dangerous?"
    ],
    "interviewQuestions": [
      "Which IPC mechanism typically achieves the highest data-transfer throughput on a single machine, and why?",
      "Why do local services (like PostgreSQL, Docker daemon, or Redis) often prefer UNIX Domain Sockets (`AF_UNIX`) over TCP loopback (`127.0.0.1`)?",
      "Why is calling non-async-signal-safe functions like `malloc()` or `printf()` inside a POSIX signal handler dangerous?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "os-mod-7-core",
    "subject": "os",
    "topicId": "os-mod-7",
    "topic": "CPU Scheduling Fundamentals",
    "section": "OS Module 7",
    "title": "CPU Scheduling Fundamentals",
    "content": "CPU scheduling is how the operating system decides which ready process gets to run on a CPU core next when multiple processes are waiting. It aims to balance keeping the CPU busy (throughput), finishing tasks quickly (turnaround time), and keeping interactive apps snappy (response time).\n\nKey Points:\n• The scheduler chooses which Ready process runs next; the dispatcher performs the context switch, mode switch, and jump to the process's instruction pointer.\n• Throughput and Turnaround Time measure batch efficiency, whereas Response Time governs interactive responsiveness.\n• The Convoy Effect occurs in non-preemptive FCFS when short I/O-bound tasks stall behind one long CPU-bound task, hurting both response time and device utilization.",
    "keyConcepts": [
      "cpu scheduling fundamentals",
      "the scheduler chooses which ready process runs next; the dispatcher performs the context switch, mode switch, and jump to the process's instruction pointer.",
      "throughput and turnaround time measure batch efficiency, whereas response time governs interactive responsiveness.",
      "the convoy effect occurs in non-preemptive fcfs when short i/o-bound tasks stall behind one long cpu-bound task, hurting both response time and device utilization."
    ],
    "interviewQuestions": [],
    "sourceId": "silberschatz-osc-10e"
  },
  {
    "id": "os-mod-7-compare",
    "subject": "os",
    "topicId": "os-mod-7",
    "topic": "CPU Scheduling Fundamentals",
    "section": "OS Module 7 · Trade-offs",
    "title": "Scheduling Metrics (TAT, WT, RT), Dispatcher & Convoy Effect",
    "content": "Turnaround Time = Completion - Arrival; Waiting Time = Turnaround - Burst; Response Time = First CPU Run - Arrival. The Scheduler picks which Ready job runs next, while the Dispatcher performs the context/mode switch (Dispatch Latency). Non-preemptive FCFS suffers from the Convoy Effect when short I/O-bound tasks stall behind one long CPU-bound task. Aging prevents Priority Starvation; Linux nice values range from -20 (highest priority) to +19 (lowest).",
    "keyConcepts": [
      "turnaround time",
      "waiting time",
      "response time",
      "dispatcher",
      "dispatch latency",
      "convoy effect",
      "starvation",
      "aging",
      "nice value",
      "affinity",
      "preemptive"
    ],
    "interviewQuestions": [],
    "sourceId": "silberschatz-osc-10e"
  },
  {
    "id": "os-mod-7-qa",
    "subject": "os",
    "topicId": "os-mod-7",
    "topic": "CPU Scheduling Fundamentals",
    "section": "OS Module 7 · Interview Q&A",
    "title": "CPU Scheduling Fundamentals — High-Yield Interview Q&A",
    "content": "Q: How is Turnaround Time (TAT) defined in CPU scheduling?\nA: Completion Time - Arrival Time — Turnaround Time measures the total wall-clock time from when a process enters the system (arrives) until it finishes execution.\n\nQ: In which two situations can a strictly non-preemptive scheduler switch away from the currently running process?\nA: Only when the running process voluntarily blocks (e.g., I/O or lock wait) or terminates — Non-preemptive schedulers never forcibly interrupt a running process; they wait until it yields or exits.\n\nQ: Why can a preemptive kernel (PREEMPT) provide better audio/UI/RPC tail latency than a non-preemptive kernel even though user space is already preemptive?\nA: In a non-preemptive kernel, a thread running a long kernel syscall or driver path cannot be preempted until it returns to user mode, delaying urgent threads — Kernel preemption lets the scheduler interrupt long in-kernel execution paths (when not holding spinlocks) to dispatch higher-priority tasks promptly.",
    "keyConcepts": [
      "how is turnaround time (tat) defined in cpu scheduling?",
      "in which two situations can a strictly non-preemptive scheduler switch away from the currently running process?",
      "why can a preemptive kernel (preempt) provide better audio/ui/rpc tail latency than a non-preemptive kernel even though user space is already preemptive?"
    ],
    "interviewQuestions": [
      "How is Turnaround Time (TAT) defined in CPU scheduling?",
      "In which two situations can a strictly non-preemptive scheduler switch away from the currently running process?",
      "Why can a preemptive kernel (PREEMPT) provide better audio/UI/RPC tail latency than a non-preemptive kernel even though user space is already preemptive?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "os-mod-8-core",
    "subject": "os",
    "topicId": "os-mod-8",
    "topic": "CPU Scheduling Algorithms",
    "section": "OS Module 8",
    "title": "CPU Scheduling Algorithms",
    "content": "CPU scheduling algorithms define the exact rule for picking the next ready task. Common algorithms include FCFS (simple arrival order), SJF/SRTF (shortest job first, minimizing average wait), Round Robin (fixed time slices for fairness), MLFQ (multi-queue adaptive priority), and Linux CFS (fair share via virtual runtime).\n\nKey Points:\n• SRTF (preemptive SJF) minimizes average waiting time, but real OSes cannot know future CPU burst lengths without heuristics.\n• Round Robin balances fairness and response time: too small a quantum wastes CPU on context switches; too large a quantum degrades into FCFS.\n• MLFQ adapts without prior burst knowledge by keeping I/O-yielding tasks high and demoting CPU hogs, using periodic priority boosts (aging) to prevent starvation; Linux CFS tracks fair CPU share via vruntime.",
    "keyConcepts": [
      "cpu scheduling algorithms",
      "srtf (preemptive sjf) minimizes average waiting time, but real oses cannot know future cpu burst lengths without heuristics.",
      "round robin balances fairness and response time: too small a quantum wastes cpu on context switches; too large a quantum degrades into fcfs.",
      "mlfq adapts without prior burst knowledge by keeping i/o-yielding tasks high and demoting cpu hogs, using periodic priority boosts (aging) to prevent starvation; linux cfs tracks fair cpu share via vruntime."
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-8-compare",
    "subject": "os",
    "topicId": "os-mod-8",
    "topic": "CPU Scheduling Algorithms",
    "section": "OS Module 8 · Trade-offs",
    "title": "FCFS vs SJF/SRTF vs Round Robin vs MLFQ vs Linux CFS",
    "content": "SRTF (preemptive SJF) minimizes average waiting time, though burst lengths aren't known upfront. Round Robin ensures bounded response time via time quantum q (too small = excessive context switches; too large = degrades to FCFS). MLFQ keeps I/O-yielding tasks high-priority and demotes CPU hogs, using periodic Priority Boosts to prevent starvation. Linux CFS schedules the runnable task with the smallest vruntime (weighted fair CPU share) in O(log N).",
    "keyConcepts": [
      "fcfs",
      "sjf",
      "srtf",
      "round robin",
      "time quantum",
      "mlfq",
      "priority boost",
      "cfs",
      "vruntime",
      "eevdf",
      "edf"
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-8-qa",
    "subject": "os",
    "topicId": "os-mod-8",
    "topic": "CPU Scheduling Algorithms",
    "section": "OS Module 8 · Interview Q&A",
    "title": "CPU Scheduling Algorithms — High-Yield Interview Q&A",
    "content": "Q: Which scheduling algorithm is provably optimal for minimizing average waiting time for a given set of jobs with known bursts?\nA: Shortest Job First (SJF) / Shortest Remaining Time First (SRTF) — Executing the shortest remaining job first moves short jobs out of the waiting line as early as possible, strictly minimizing average waiting time.\n\nQ: In Round Robin scheduling, what happens if the time quantum `q` is set extremely small (e.g., 50 microseconds)?\nA: Throughput drops sharply because context-switch overhead consumes a huge fraction of CPU time — Time quantum selection balances responsiveness (smaller q) against context switch efficiency (larger q); typically 80% of CPU bursts should complete within one quantum.\n\nQ: How could a clever user exploit a naive MLFQ implementation that only tracks full-quantum usage without accounting for partial ticks?\nA: By issuing a quick I/O call right before 99% of its time quantum expires, staying at the highest priority indefinitely and monopolizing the CPU — Modern MLFQ accounts for total CPU time used at each priority level across slices, demoting a task once its cumulative allotment is spent regardless of I/O yields.",
    "keyConcepts": [
      "which scheduling algorithm is provably optimal for minimizing average waiting time for a given set of jobs with known bursts?",
      "in round robin scheduling, what happens if the time quantum `q` is set extremely small (e.g., 50 microseconds)?",
      "how could a clever user exploit a naive mlfq implementation that only tracks full-quantum usage without accounting for partial ticks?"
    ],
    "interviewQuestions": [
      "Which scheduling algorithm is provably optimal for minimizing average waiting time for a given set of jobs with known bursts?",
      "In Round Robin scheduling, what happens if the time quantum `q` is set extremely small (e.g., 50 microseconds)?",
      "How could a clever user exploit a naive MLFQ implementation that only tracks full-quantum usage without accounting for partial ticks?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "os-mod-9-core",
    "subject": "os",
    "topicId": "os-mod-9",
    "topic": "Concurrency & Synchronization Primitives",
    "section": "OS Module 9",
    "title": "Concurrency & Synchronization Primitives",
    "content": "Process synchronization coordinates concurrent threads or processes accessing shared mutable data so updates do not interleave into race conditions. It relies on hardware atomic primitives (like Compare-and-Swap), locks, spinlocks, and memory barriers to ensure updates happen safely and visibly across CPU cores.\n\nKey Points:\n• Operations like counter++ compile into separate load, increment, and store instructions, causing lost updates unless guarded by locks or atomic primitives.\n• Compare-and-Swap (CAS) updates memory only if it still matches an expected value, enabling lock-free algorithms—though naive CAS can miss intermediate changes (the ABA problem).\n• volatile prevents compiler caching in registers but does not guarantee atomicity or cross-core ordering; use std::atomic / synchronized / mutexes for thread safety.",
    "keyConcepts": [
      "concurrency & synchronization primitives",
      "operations like counter++ compile into separate load, increment, and store instructions, causing lost updates unless guarded by locks or atomic primitives.",
      "compare-and-swap (cas) updates memory only if it still matches an expected value, enabling lock-free algorithms—though naive cas can miss intermediate changes (the aba problem).",
      "volatile prevents compiler caching in registers but does not guarantee atomicity or cross-core ordering; use std::atomic / synchronized / mutexes for thread safety."
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-9-compare",
    "subject": "os",
    "topicId": "os-mod-9",
    "topic": "Concurrency & Synchronization Primitives",
    "section": "OS Module 9 · Trade-offs",
    "title": "Atomics (CAS/TAS), ABA Problem, volatile vs atomic & Spinlocks",
    "content": "counter++ is a non-atomic load-add-store sequence prone to lost updates. Hardware atomics (Test-and-Set, Compare-and-Swap / CAS) execute indivisibly, enabling lock-free updates—though naive pointer CAS suffers from the ABA problem (solved via version tags or hazard pointers/RCU). In C/C++, volatile prevents compiler register caching only; use std::atomic or mutexes for atomicity and memory-order visibility. Spinlocks beat blocking mutexes only for sub-microsecond multi-core holds or interrupt context.",
    "keyConcepts": [
      "race condition",
      "atomic",
      "compare and swap",
      "cas",
      "test and set",
      "aba problem",
      "volatile",
      "memory barrier",
      "spinlock",
      "lock contention",
      "rcu",
      "reentrant"
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-9-qa",
    "subject": "os",
    "topicId": "os-mod-9",
    "topic": "Concurrency & Synchronization Primitives",
    "section": "OS Module 9 · Interview Q&A",
    "title": "Concurrency & Synchronization Primitives — High-Yield Interview Q&A",
    "content": "Q: What is a Race Condition in concurrent programming?\nA: When multiple threads access shared mutable state concurrently and the correctness of the result depends on non-deterministic timing/interleaving — Race conditions cause sporadic, hard-to-reproduce data corruption whenever thread interleavings overlap non-atomic read-modify-write steps.\n\nQ: When is a Spinlock preferred over a blocking Mutex, and when is it a terrible choice?\nA: Spinlocks are preferred for ultra-short critical sections on multi-core CPUs (shorter than 2 context switches) and inside interrupt handlers; terrible for long/I/O-bound sections or single-core CPUs — Spinning longer than a context switch wastes entire CPU slices; on a single core, spinning prevents the lock holder from even getting scheduled.\n\nQ: What is the ABA Problem in lock-free programming with Compare-and-Swap (CAS)?\nA: A thread reads value A, gets preempted while another thread changes A -> B -> A, and then the first thread's CAS sees A and mistakenly assumes nothing changed (corrupting linked structures) — Even though the pointer value matches A again, the underlying node may have been freed and reallocated; fixed via version/epoch tags (tagged pointers) or hazard pointers/RCU.",
    "keyConcepts": [
      "what is a race condition in concurrent programming?",
      "when is a spinlock preferred over a blocking mutex, and when is it a terrible choice?",
      "what is the aba problem in lock-free programming with compare-and-swap (cas)?"
    ],
    "interviewQuestions": [
      "What is a Race Condition in concurrent programming?",
      "When is a Spinlock preferred over a blocking Mutex, and when is it a terrible choice?",
      "What is the ABA Problem in lock-free programming with Compare-and-Swap (CAS)?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "os-mod-10-core",
    "subject": "os",
    "topicId": "os-mod-10",
    "topic": "Critical Section Problem",
    "section": "OS Module 10",
    "title": "Critical Section Problem",
    "content": "The Critical Section problem is how to safely control access to a shared code block where multiple threads read or modify shared data. Any valid solution must guarantee Mutual Exclusion (one thread inside at a time), Progress (no indefinite stall when free), and Bounded Waiting (no starvation).\n\nKey Points:\n• Any valid critical section solution must satisfy Mutual Exclusion (at most one thread inside), Progress (no indefinite delay when free), and Bounded Waiting (no starvation).\n• Peterson's algorithm solves 2-thread mutual exclusion in theory, but modern compilers and multi-core CPUs reorder loads/stores unless explicit memory fences or sequential atomics are used.\n• Lock-free algorithms guarantee system-wide progress via CAS retries, avoiding lock contention deadlocks at the cost of higher design complexity and potential retry overhead.",
    "keyConcepts": [
      "critical section problem",
      "any valid critical section solution must satisfy mutual exclusion (at most one thread inside), progress (no indefinite delay when free), and bounded waiting (no starvation).",
      "peterson's algorithm solves 2-thread mutual exclusion in theory, but modern compilers and multi-core cpus reorder loads/stores unless explicit memory fences or sequential atomics are used.",
      "lock-free algorithms guarantee system-wide progress via cas retries, avoiding lock contention deadlocks at the cost of higher design complexity and potential retry overhead."
    ],
    "interviewQuestions": [],
    "sourceId": "silberschatz-osc-10e"
  },
  {
    "id": "os-mod-10-compare",
    "subject": "os",
    "topicId": "os-mod-10",
    "topic": "Critical Section Problem",
    "section": "OS Module 10 · Trade-offs",
    "title": "Critical Section Criteria, Peterson's Algorithm, Livelock & Lock-Free",
    "content": "Valid critical section solutions satisfy Mutual Exclusion, Progress (idle remainder code must not block peers—violated by Strict Alternation), and Bounded Waiting (no starvation). Peterson's algorithm works under sequential consistency, but out-of-order multi-core CPUs break it without memory fences. In a Livelock, threads actively keep changing state (burning CPU) with zero progress. Lock-Free guarantees global progress; Wait-Free guarantees bounded steps for every thread; Ticket Locks enforce FIFO fairness.",
    "keyConcepts": [
      "critical section",
      "mutual exclusion",
      "progress",
      "bounded waiting",
      "strict alternation",
      "peterson",
      "livelock",
      "lock free",
      "wait free",
      "ticket lock",
      "coarse grained",
      "fine grained"
    ],
    "interviewQuestions": [],
    "sourceId": "silberschatz-osc-10e"
  },
  {
    "id": "os-mod-10-qa",
    "subject": "os",
    "topicId": "os-mod-10",
    "topic": "Critical Section Problem",
    "section": "OS Module 10 · Interview Q&A",
    "title": "Critical Section Problem — High-Yield Interview Q&A",
    "content": "Q: What are the three mandatory requirements that every valid solution to the Critical Section problem must satisfy?\nA: Mutual Exclusion, Progress, and Bounded Waiting — Mutual Exclusion prevents simultaneous entry, Progress ensures selection cannot stall indefinitely when the CS is free, and Bounded Waiting prevents starvation.\n\nQ: In the naive \"Strict Alternation\" approach (`while (turn != id); /* CS */ turn = other;`), which Critical Section requirement is violated?\nA: Progress—if Thread 0 never wants to enter again, Thread 1 cannot enter twice in a row even though the CS is completely free — Strict alternation forces P0 -> P1 -> P0 -> P1 lockstep; a thread idling in its Remainder section blocks its peer, violating Progress.\n\nQ: Why does Peterson's Algorithm fail on modern x86/ARM multi-core CPUs unless explicit memory barriers (`memory_order_seq_cst`) are added?\nA: Store buffers and out-of-order execution let `flag[i] = true` be delayed behind reading `flag[j]`, allowing both threads to read `flag[peer] == false` and enter the CS simultaneously — Peterson's correctness proof assumes sequential consistency; hardware store-load reordering breaks it unless a full memory fence enforces visibility before reading the peer's flag.",
    "keyConcepts": [
      "what are the three mandatory requirements that every valid solution to the critical section problem must satisfy?",
      "in the naive \"strict alternation\" approach (`while (turn != id); /* cs */ turn = other;`), which critical section requirement is violated?",
      "why does peterson's algorithm fail on modern x86/arm multi-core cpus unless explicit memory barriers (`memory_order_seq_cst`) are added?"
    ],
    "interviewQuestions": [
      "What are the three mandatory requirements that every valid solution to the Critical Section problem must satisfy?",
      "In the naive \"Strict Alternation\" approach (`while (turn != id); /* CS */ turn = other;`), which Critical Section requirement is violated?",
      "Why does Peterson's Algorithm fail on modern x86/ARM multi-core CPUs unless explicit memory barriers (`memory_order_seq_cst`) are added?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "os-mod-11-core",
    "subject": "os",
    "topicId": "os-mod-11",
    "topic": "Mutexes, Semaphores & Condition Variables",
    "section": "OS Module 11",
    "title": "Mutexes, Semaphores & Condition Variables",
    "content": "Mutexes, Semaphores, and Condition Variables are the main synchronization tools for multi-threaded code. A Mutex is a lock with strict ownership (only the locker can unlock it), a Semaphore is a signaling/resource counter with no owner, and a Condition Variable lets threads sleep until a shared condition becomes true.\n\nKey Points:\n• A Mutex enforces ownership (only the locking thread may unlock it), whereas a Semaphore is a counter-based signaling mechanism with no owner.\n• Always wrap condition variable waits in a `while (!condition)` loop—never an `if`—to guard against spurious wakeups and another thread consuming the state first.\n• Priority Inversion stalls a high-priority thread waiting on a low-priority lock holder preempted by medium-priority work; Priority Inheritance temporarily boosts the holder's priority.",
    "keyConcepts": [
      "mutexes, semaphores & condition variables",
      "a mutex enforces ownership (only the locking thread may unlock it), whereas a semaphore is a counter-based signaling mechanism with no owner.",
      "always wrap condition variable waits in a `while (!condition)` loop—never an `if`—to guard against spurious wakeups and another thread consuming the state first.",
      "priority inversion stalls a high-priority thread waiting on a low-priority lock holder preempted by medium-priority work; priority inheritance temporarily boosts the holder's priority."
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-11-compare",
    "subject": "os",
    "topicId": "os-mod-11",
    "topic": "Mutexes, Semaphores & Condition Variables",
    "section": "OS Module 11 · Trade-offs",
    "title": "Mutex vs Semaphore, Condition Variables, Priority Inversion & Futex",
    "content": "A Mutex has strict thread ownership (only the locker unlocks); a Semaphore is an ownerless signaling/pool counter (`wait`/`post`). In Bounded Buffer, always `sem_wait(empty/full)` BEFORE `lock(mutex)` to prevent deadlock. Always wrap `pthread_cond_wait(&cv, &m)` in `while (!cond)`—never `if`—for spurious wakeups and stolen conditions. Priority Inversion stalls a high-priority waiter behind a preempted low-priority lock holder (fixed by Priority Inheritance). Linux Futexes use fast user-space CAS when uncontended and enter kernel only to sleep/wake.",
    "keyConcepts": [
      "mutex",
      "semaphore",
      "binary semaphore",
      "counting semaphore",
      "condition variable",
      "spurious wakeup",
      "lost wakeup",
      "rwlock",
      "priority inversion",
      "priority inheritance",
      "futex",
      "recursive mutex"
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-11-qa",
    "subject": "os",
    "topicId": "os-mod-11",
    "topic": "Mutexes, Semaphores & Condition Variables",
    "section": "OS Module 11 · Interview Q&A",
    "title": "Mutexes, Semaphores & Condition Variables — High-Yield Interview Q&A",
    "content": "Q: What is the key semantic difference between a Mutex and a Binary Semaphore?\nA: A Mutex enforces ownership (only the thread that locked it can unlock it), whereas a Semaphore is a signaling counter with no ownership — Ownership enables mutexes to support priority inheritance and deadlock detection, while semaphores let a producer thread signal a consumer thread.\n\nQ: In the Bounded Buffer problem, what deadlock occurs if a producer does `lock(mutex); sem_wait(&empty);` instead of `sem_wait(&empty); lock(mutex);`?\nA: When the buffer is full, the producer holds `mutex` and sleeps waiting for `empty`, preventing any consumer from acquiring `mutex` to drain an item — Never sleep on a condition/semaphore while holding the mutex needed by the thread that wakes you—always wait on `empty`/`full` BEFORE acquiring `mutex`.\n\nQ: How does a Linux Futex (Fast Userspace Mutex) avoid expensive kernel system calls in the common uncontended case?\nA: Threads acquire/release the lock via a single atomic CAS on a user-space integer; the kernel `futex()` syscall is invoked ONLY on contention to sleep or wake waiters — In uncontended execution, locking and unlocking take nanoseconds in user space with zero kernel traps; contention falls back cleanly to kernel wait queues.",
    "keyConcepts": [
      "what is the key semantic difference between a mutex and a binary semaphore?",
      "in the bounded buffer problem, what deadlock occurs if a producer does `lock(mutex); sem_wait(&empty);` instead of `sem_wait(&empty); lock(mutex);`?",
      "how does a linux futex (fast userspace mutex) avoid expensive kernel system calls in the common uncontended case?"
    ],
    "interviewQuestions": [
      "What is the key semantic difference between a Mutex and a Binary Semaphore?",
      "In the Bounded Buffer problem, what deadlock occurs if a producer does `lock(mutex); sem_wait(&empty);` instead of `sem_wait(&empty); lock(mutex);`?",
      "How does a Linux Futex (Fast Userspace Mutex) avoid expensive kernel system calls in the common uncontended case?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "os-mod-12-core",
    "subject": "os",
    "topicId": "os-mod-12",
    "topic": "Deadlocks & Resource Allocation",
    "section": "OS Module 12",
    "title": "Deadlocks & Resource Allocation",
    "content": "A deadlock is a permanent stall where two or more threads or processes wait on resources held by each other in a cycle, so none can ever proceed. It requires four Coffman conditions at once: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.\n\nKey Points:\n• All four Coffman conditions—Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait—must hold simultaneously for a deadlock to occur.\n• In a Resource Allocation Graph, a cycle guarantees deadlock when every resource has 1 instance, but is only a necessary (not sufficient) warning for multi-instance resources.\n• Deadlocked threads block at 0% CPU; livelocked threads keep retrying/reacting at high CPU without making progress; starved threads remain runnable but never get scheduled.",
    "keyConcepts": [
      "deadlocks & resource allocation",
      "all four coffman conditions—mutual exclusion, hold and wait, no preemption, and circular wait—must hold simultaneously for a deadlock to occur.",
      "in a resource allocation graph, a cycle guarantees deadlock when every resource has 1 instance, but is only a necessary (not sufficient) warning for multi-instance resources.",
      "deadlocked threads block at 0% cpu; livelocked threads keep retrying/reacting at high cpu without making progress; starved threads remain runnable but never get scheduled."
    ],
    "interviewQuestions": [],
    "sourceId": "silberschatz-osc-10e"
  },
  {
    "id": "os-mod-12-compare",
    "subject": "os",
    "topicId": "os-mod-12",
    "topic": "Deadlocks & Resource Allocation",
    "section": "OS Module 12 · Trade-offs",
    "title": "Coffman Conditions, Resource Allocation Graphs & Deadlock Debugging",
    "content": "Deadlock requires Mutual Exclusion, Hold & Wait, No Preemption, and Circular Wait simultaneously. In a single-instance RAG, a cycle <=> deadlock; in a multi-instance RAG, a cycle is necessary but not sufficient. Deadlocked threads sit blocked at ~0% CPU (visible as lock cycles in thread dumps), unlike spinning livelocks. Read-only resources never deadlock (no mutual exclusion). Classic AB-BA lock deadlocks and thread-pool `.get()` starvation deadlocks are prevented via consistent lock ordering or separate pools.",
    "keyConcepts": [
      "deadlock",
      "coffman conditions",
      "resource allocation graph",
      "rag",
      "wait for graph",
      "circular wait",
      "hold and wait",
      "no preemption",
      "self deadlock",
      "thread pool deadlock"
    ],
    "interviewQuestions": [],
    "sourceId": "silberschatz-osc-10e"
  },
  {
    "id": "os-mod-12-qa",
    "subject": "os",
    "topicId": "os-mod-12",
    "topic": "Deadlocks & Resource Allocation",
    "section": "OS Module 12 · Interview Q&A",
    "title": "Deadlocks & Resource Allocation — High-Yield Interview Q&A",
    "content": "Q: What are the four simultaneous Coffman conditions required for a Deadlock to occur?\nA: Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait — All four conditions must hold at the same time; breaking any single one guarantees deadlock cannot happen.\n\nQ: If a Resource Allocation Graph contains a directed cycle, but resource types have MULTIPLE instances (e.g., 2 printers of type R1), is the system guaranteed to be deadlocked?\nA: No—a cycle is necessary but NOT sufficient; a process outside the cycle might release another instance of that resource and break the wait — Always distinguish single-instance RAG (cycle <=> deadlock) from multi-instance RAG (cycle => possible deadlock, check reducible graph/safety).\n\nQ: Suppose 3 processes each need at most 2 instances of a resource R. With 4 total instances of R, is deadlock possible?\nA: No—by the pigeonhole principle, even if all 3 processes hold 1 instance (3 total), 1 free instance remains so at least one process can reach its max of 2, finish, and release — Worst-case pre-deadlock holds = sum(max_i - 1) = 3*(2-1) = 3; having 4 >= 3 + 1 guarantees at least one process can complete.",
    "keyConcepts": [
      "what are the four simultaneous coffman conditions required for a deadlock to occur?",
      "if a resource allocation graph contains a directed cycle, but resource types have multiple instances (e.g., 2 printers of type r1), is the system guaranteed to be deadlocked?",
      "suppose 3 processes each need at most 2 instances of a resource r. with 4 total instances of r, is deadlock possible?"
    ],
    "interviewQuestions": [
      "What are the four simultaneous Coffman conditions required for a Deadlock to occur?",
      "If a Resource Allocation Graph contains a directed cycle, but resource types have MULTIPLE instances (e.g., 2 printers of type R1), is the system guaranteed to be deadlocked?",
      "Suppose 3 processes each need at most 2 instances of a resource R. With 4 total instances of R, is deadlock possible?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "os-mod-13-core",
    "subject": "os",
    "topicId": "os-mod-13",
    "topic": "Deadlock Prevention, Avoidance & Detection",
    "section": "OS Module 13",
    "title": "Deadlock Prevention, Avoidance & Detection",
    "content": "Deadlock handling falls into four strategies: Prevention (breaking a Coffman condition, such as always acquiring locks in a fixed global order), Avoidance (checking safe states dynamically like Banker's Algorithm), Detection & Recovery (finding cycles and rolling back a victim), and the Ostrich approach (ignoring rare deadlocks in general OSes).\n\nKey Points:\n• The most practical deadlock prevention technique in production code is global lock ordering—always acquiring locks in a fixed ascending order to break Circular Wait.\n• An Unsafe State is not automatically deadlocked, but the OS can no longer guarantee completion if all processes request their remaining maximum resources.\n• Desktop and server OSes (Linux, Windows) skip Banker's Algorithm (Ostrich approach) because processes cannot declare max resource needs upfront and per-allocation checks add heavy overhead.",
    "keyConcepts": [
      "deadlock prevention, avoidance & detection",
      "the most practical deadlock prevention technique in production code is global lock ordering—always acquiring locks in a fixed ascending order to break circular wait.",
      "an unsafe state is not automatically deadlocked, but the os can no longer guarantee completion if all processes request their remaining maximum resources.",
      "desktop and server oses (linux, windows) skip banker's algorithm (ostrich approach) because processes cannot declare max resource needs upfront and per-allocation checks add heavy overhead."
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-13-compare",
    "subject": "os",
    "topicId": "os-mod-13",
    "topic": "Deadlock Prevention, Avoidance & Detection",
    "section": "OS Module 13 · Trade-offs",
    "title": "Deadlock Prevention vs Avoidance (Banker's) vs Detection vs Ostrich",
    "content": "Prevention breaks a Coffman condition structurally—most practically ordering locks globally by ID to eliminate Circular Wait. Avoidance (Banker's Algorithm) keeps the system in a Safe State using `Need = Max - Allocation`; an Unsafe State isn't necessarily deadlocked, just not guaranteed safe. Mainstream OSes (Linux/Windows) use the Ostrich approach because apps cannot declare max needs upfront, whereas databases use Wait-For Graph detection + transaction rollback or Wait-Die/Wound-Wait timestamps.",
    "keyConcepts": [
      "deadlock prevention",
      "deadlock avoidance",
      "banker algorithm",
      "safe state",
      "unsafe state",
      "ostrich algorithm",
      "deadlock detection",
      "wait die",
      "wound wait",
      "trylock"
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-13-qa",
    "subject": "os",
    "topicId": "os-mod-13",
    "topic": "Deadlock Prevention, Avoidance & Detection",
    "section": "OS Module 13 · Interview Q&A",
    "title": "Deadlock Prevention, Avoidance & Detection — High-Yield Interview Q&A",
    "content": "Q: What is the core difference between Deadlock Prevention and Deadlock Avoidance?\nA: Prevention statically breaks at least one Coffman condition by design; Avoidance dynamically inspects resource requests at runtime to keep the system in a Safe State — Prevention makes deadlock structurally impossible (e.g., lock ordering); Avoidance (e.g., Banker's) checks every allocation dynamically.\n\nQ: In Banker's Algorithm, how is the `Need` matrix computed from `Max` and `Allocation`?\nA: Need = Max - Allocation — `Need[i][j]` represents how many additional units of resource `j` process `i` might still request to finish.\n\nQ: Why do modern database systems (like PostgreSQL and InnoDB) prefer Deadlock Detection + Transaction Rollback over global lock ordering for arbitrary SQL transactions?\nA: SQL transactions touch dynamic user-queried rows in arbitrary order across queries, so global upfront lock ordering isn't feasible; rolling back a victim transaction is safe because ACID undo logs exist — Because transactional undo/WAL guarantees clean rollback, databases can use Wait-For Graph detection and abort the youngest/cheapest deadlock victim.",
    "keyConcepts": [
      "what is the core difference between deadlock prevention and deadlock avoidance?",
      "in banker's algorithm, how is the `need` matrix computed from `max` and `allocation`?",
      "why do modern database systems (like postgresql and innodb) prefer deadlock detection + transaction rollback over global lock ordering for arbitrary sql transactions?"
    ],
    "interviewQuestions": [
      "What is the core difference between Deadlock Prevention and Deadlock Avoidance?",
      "In Banker's Algorithm, how is the `Need` matrix computed from `Max` and `Allocation`?",
      "Why do modern database systems (like PostgreSQL and InnoDB) prefer Deadlock Detection + Transaction Rollback over global lock ordering for arbitrary SQL transactions?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "os-mod-14-core",
    "subject": "os",
    "topicId": "os-mod-14",
    "topic": "Memory Management & Fragmentation",
    "section": "OS Module 14",
    "title": "Memory Management & Fragmentation",
    "content": "Memory management allocates RAM to processes, isolates address spaces via the MMU, and minimizes wasted memory. Contiguous schemes suffer from External Fragmentation (free RAM split into tiny gaps), while fixed-size block/page allocation trades that for small Internal Fragmentation inside allocated blocks.\n\nKey Points:\n• Internal fragmentation wastes unused space inside an allocated fixed block (e.g., 4 KB pages); external fragmentation splits free RAM into unusable non-contiguous gaps.\n• First-Fit is usually faster and fragments memory less severely in practice than Best-Fit, which leaves tiny slivers across the heap.\n• Linux kernel allocators use Buddy Allocation (power-of-2 page blocks to coalesce free memory) and Slab/SLUB caches for frequently used kernel objects.",
    "keyConcepts": [
      "memory management & fragmentation",
      "internal fragmentation wastes unused space inside an allocated fixed block (e.g., 4 kb pages); external fragmentation splits free ram into unusable non-contiguous gaps.",
      "first-fit is usually faster and fragments memory less severely in practice than best-fit, which leaves tiny slivers across the heap.",
      "linux kernel allocators use buddy allocation (power-of-2 page blocks to coalesce free memory) and slab/slub caches for frequently used kernel objects."
    ],
    "interviewQuestions": [],
    "sourceId": "silberschatz-osc-10e"
  },
  {
    "id": "os-mod-14-compare",
    "subject": "os",
    "topicId": "os-mod-14",
    "topic": "Memory Management & Fragmentation",
    "section": "OS Module 14 · Trade-offs",
    "title": "Internal vs External Fragmentation, Buddy/Slab & User Allocators",
    "content": "Internal Fragmentation wastes slack inside fixed blocks (e.g., 4 KB pages); External Fragmentation scatters free RAM into tiny gaps between variable allocations (Best-Fit worsens slivers compared to First-Fit; Compaction is costly). Paging eliminates external fragmentation. Linux pairs the Buddy Allocator (power-of-2 page coalescing) with Slab/SLUB object caches; user-space `jemalloc`/`tcmalloc` use thread-local caches and arenas to cut contention and fragmentation. ASLR randomizes virtual addresses for security.",
    "keyConcepts": [
      "mmu",
      "internal fragmentation",
      "external fragmentation",
      "first fit",
      "best fit",
      "compaction",
      "buddy system",
      "slab",
      "jemalloc",
      "tcmalloc",
      "aslr",
      "sigsegv",
      "static vs dynamic linking"
    ],
    "interviewQuestions": [],
    "sourceId": "silberschatz-osc-10e"
  },
  {
    "id": "os-mod-14-qa",
    "subject": "os",
    "topicId": "os-mod-14",
    "topic": "Memory Management & Fragmentation",
    "section": "OS Module 14 · Interview Q&A",
    "title": "Memory Management & Fragmentation — High-Yield Interview Q&A",
    "content": "Q: What is the primary role of the Memory Management Unit (MMU)?\nA: Translating virtual/logical addresses generated by the CPU into physical RAM addresses and enforcing memory access protections — The MMU performs hardware-speed virtual-to-physical translation and traps invalid or unauthorized memory accesses.\n\nQ: How does Memory Compaction resolve External Fragmentation in contiguous allocators, and why is it expensive?\nA: It shifts all allocated blocks together to coalesce free holes into one large contiguous region, requiring expensive memory copying and updating pointers/relocation registers — Shifting gigabytes of live memory (and updating object references in managed runtimes like compacting GCs) is costly—this is why OSes prefer Paging.\n\nQ: Why do high-performance C++/Rust services often replace default `malloc` with `jemalloc` or `tcmalloc` in production?\nA: To reduce multi-threaded lock contention via thread-local caches and size-classed arenas, and to lower long-running memory fragmentation/RSS bloat — Size-class segregation and per-thread/per-CPU arenas dramatically cut RSS fragmentation and allocation tail latency under heavy multi-core churn.",
    "keyConcepts": [
      "what is the primary role of the memory management unit (mmu)?",
      "how does memory compaction resolve external fragmentation in contiguous allocators, and why is it expensive?",
      "why do high-performance c++/rust services often replace default `malloc` with `jemalloc` or `tcmalloc` in production?"
    ],
    "interviewQuestions": [
      "What is the primary role of the Memory Management Unit (MMU)?",
      "How does Memory Compaction resolve External Fragmentation in contiguous allocators, and why is it expensive?",
      "Why do high-performance C++/Rust services often replace default `malloc` with `jemalloc` or `tcmalloc` in production?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "os-mod-15-core",
    "subject": "os",
    "topicId": "os-mod-15",
    "topic": "Paging & Address Translation",
    "section": "OS Module 15",
    "title": "Paging & Address Translation",
    "content": "Paging is a memory management scheme that splits a process's virtual memory into fixed-size pages and physical RAM into equal-sized frames, letting any free frame back any virtual page without external fragmentation. The MMU translates virtual addresses via page tables and caches recent translations in the fast TLB hardware cache.\n\nKey Points:\n• Paging divides virtual memory into pages and RAM into equal-sized frames, eliminating external fragmentation at the cost of small internal fragmentation in the last page.\n• The TLB caches recent virtual-to-physical translations on-chip; without it, every memory access would require extra RAM lookups to walk the page table.\n• 64-bit systems use multi-level page tables so unused virtual address ranges consume zero page-table RAM, while Huge Pages (2 MB / 1 GB) boost database performance by reducing TLB misses.",
    "keyConcepts": [
      "paging & address translation",
      "paging divides virtual memory into pages and ram into equal-sized frames, eliminating external fragmentation at the cost of small internal fragmentation in the last page.",
      "the tlb caches recent virtual-to-physical translations on-chip; without it, every memory access would require extra ram lookups to walk the page table.",
      "64-bit systems use multi-level page tables so unused virtual address ranges consume zero page-table ram, while huge pages (2 mb / 1 gb) boost database performance by reducing tlb misses."
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-15-compare",
    "subject": "os",
    "topicId": "os-mod-15",
    "topic": "Paging & Address Translation",
    "section": "OS Module 15 · Trade-offs",
    "title": "Paging, TLB/EMAT, Multi-Level Page Tables, Huge Pages & TLB Shootdown",
    "content": "A 32-bit address with 4 KB (`2^12`) pages splits into 20-bit Page Number + 12-bit Offset. TLB caches recent Page->Frame translations so EMAT = `h*(t+m) + (1-h)*(t+2m)` stays close to 1 RAM access. 64-bit OSes use Multi-Level Page Tables so sparse virtual spaces don't allocate gigabytes of flat tables. Huge Pages (2 MB/1 GB) boost DB TLB hit rates (though Transparent Huge Pages can spike COW latency on `fork()`). `munmap`/`mprotect` across threads trigger multi-core TLB shootdown IPIs.",
    "keyConcepts": [
      "paging",
      "page table",
      "tlb",
      "emat",
      "multi level paging",
      "inverted page table",
      "huge pages",
      "thp",
      "tlb shootdown",
      "pte",
      "valid bit",
      "dirty bit"
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-15-qa",
    "subject": "os",
    "topicId": "os-mod-15",
    "topic": "Paging & Address Translation",
    "section": "OS Module 15 · Interview Q&A",
    "title": "Paging & Address Translation — High-Yield Interview Q&A",
    "content": "Q: In a 32-bit virtual address space with a 4 KB (`2^12` bytes) page size, how are the 32 bits split between Page Number and Page Offset?\nA: 20 bits for Page Number, 12 bits for Page Offset — Since `4 KB = 2^12`, the lower 12 bits select the byte offset inside the page, leaving `32 - 12 = 20` bits for the virtual page number.\n\nQ: With a single-level page table in RAM, TLB lookup time `t = 10 ns`, RAM access time `m = 100 ns`, and TLB hit rate `h = 90%`, what is the Effective Memory Access Time (EMAT)?\nA: 120 ns — EMAT = 0.90*(10 + 100) + 0.10*(10 + 2*100) = 99 + 21 = 120 ns. Notice how high TLB hit rates keep memory speed close to 1 RAM access.\n\nQ: Why does Transparent Huge Pages (THP) sometimes cause latency spikes in latency-sensitive workloads like Redis or Java/JVM?\nA: Background compaction/defragmentation stalls to assemble contiguous 2 MB frames—and Copy-on-Write during `fork()` must copy an entire 2 MB page instead of 4 KB — That is why Redis explicitly warns against THP (`echo never > .../transparent_hugepage/enabled`) during `BGSAVE` fork workloads, whereas static hugepages (`vm.nr_hugepages`) avoid compaction stalls.",
    "keyConcepts": [
      "in a 32-bit virtual address space with a 4 kb (`2^12` bytes) page size, how are the 32 bits split between page number and page offset?",
      "with a single-level page table in ram, tlb lookup time `t = 10 ns`, ram access time `m = 100 ns`, and tlb hit rate `h = 90%`, what is the effective memory access time (emat)?",
      "why does transparent huge pages (thp) sometimes cause latency spikes in latency-sensitive workloads like redis or java/jvm?"
    ],
    "interviewQuestions": [
      "In a 32-bit virtual address space with a 4 KB (`2^12` bytes) page size, how are the 32 bits split between Page Number and Page Offset?",
      "With a single-level page table in RAM, TLB lookup time `t = 10 ns`, RAM access time `m = 100 ns`, and TLB hit rate `h = 90%`, what is the Effective Memory Access Time (EMAT)?",
      "Why does Transparent Huge Pages (THP) sometimes cause latency spikes in latency-sensitive workloads like Redis or Java/JVM?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "os-mod-16-core",
    "subject": "os",
    "topicId": "os-mod-16",
    "topic": "Page Replacement Algorithms",
    "section": "OS Module 16",
    "title": "Page Replacement Algorithms",
    "content": "Page replacement algorithms choose which RAM frame to evict to disk when a page fault occurs and memory is full. Common policies include FIFO (simple but suffers Belady's Anomaly), Optimal (theoretical best), LRU (evicts least recently used), and Clock/Second-Chance (a practical OS approximation of LRU using a reference bit).\n\nKey Points:\n• FIFO can suffer from Belady's Anomaly (more frames causing more page faults); stack algorithms like LRU and Optimal are mathematically immune to it.\n• Exact LRU is too costly to update on every CPU memory access, so production kernels approximate it with Clock (Second-Chance) using a single hardware Reference bit.\n• Global replacement lets processes claim frames from a shared pool for higher throughput, whereas Local replacement isolates one process's fault spikes from others.",
    "keyConcepts": [
      "page replacement algorithms",
      "fifo can suffer from belady's anomaly (more frames causing more page faults); stack algorithms like lru and optimal are mathematically immune to it.",
      "exact lru is too costly to update on every cpu memory access, so production kernels approximate it with clock (second-chance) using a single hardware reference bit.",
      "global replacement lets processes claim frames from a shared pool for higher throughput, whereas local replacement isolates one process's fault spikes from others."
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-16-compare",
    "subject": "os",
    "topicId": "os-mod-16",
    "topic": "Page Replacement Algorithms",
    "section": "OS Module 16 · Trade-offs",
    "title": "FIFO (Belady's Anomaly) vs Optimal vs LRU vs Clock vs Scan Resistance",
    "content": "FIFO can suffer Belady's Anomaly (more frames causing more faults), while Stack algorithms (LRU, Optimal) are immune. Optimal is an unimplementable future benchmark; exact LRU is too costly per memory access, so kernels use Clock (Second-Chance) with a hardware Reference bit (preferring clean victims over dirty ones). Pure LFU retains stale hot pages; cyclic `N+1` loops defeat N-frame LRU. Linux uses Active/Inactive 2-list LRU for scan resistance and `kswapd` + `vm.swappiness` for background reclamation.",
    "keyConcepts": [
      "page replacement",
      "belady anomaly",
      "stack algorithm",
      "fifo",
      "optimal",
      "lru",
      "clock",
      "second chance",
      "lfu",
      "kswapd",
      "swappiness",
      "scan resistance",
      "global vs local"
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-16-qa",
    "subject": "os",
    "topicId": "os-mod-16",
    "topic": "Page Replacement Algorithms",
    "section": "OS Module 16 · Interview Q&A",
    "title": "Page Replacement Algorithms — High-Yield Interview Q&A",
    "content": "Q: What is Belady's Anomaly in page replacement?\nA: A counter-intuitive behavior (seen in FIFO) where allocating MORE physical page frames causes MORE page faults for certain reference strings — Example in FIFO (`1,2,3,4,1,2,5,1,2,3,4,5`): 3 frames produce 9 faults, while 4 frames produce 10 faults.\n\nQ: Trace LRU with 3 initially empty frames on the reference string `7, 0, 1, 2, 0, 3, 0, 4, 2, 3`: how many total page faults occur?\nA: 8 page faults — Faults on: 7(F), 0(F), 1(F), 2(F, evict 7), 0(hit), 3(F, evict 1), 0(hit), 4(F, evict 2), 2(F, evict 3), 3(F, evict 0) => 8 total page faults.\n\nQ: Why does a full sequential scan of a huge 50 GB file (e.g., `grep` or backup) catastrophically pollute a naive single-queue LRU page cache, and how does Linux prevent it?\nA: Each newly read page of the 50 GB scan pushes hot working-set pages out of LRU even though scanned pages are used only once; Linux uses split Active/Inactive LRU lists so one-hit pages start on Inactive and must be hit twice to promote — Scan resistance (two-list Active/Inactive LRU, or W-TinyLFU / ARC in storage caches) stops one-time sequential scans from evicting genuinely hot data.",
    "keyConcepts": [
      "what is belady's anomaly in page replacement?",
      "trace lru with 3 initially empty frames on the reference string `7, 0, 1, 2, 0, 3, 0, 4, 2, 3`: how many total page faults occur?",
      "why does a full sequential scan of a huge 50 gb file (e.g., `grep` or backup) catastrophically pollute a naive single-queue lru page cache, and how does linux prevent it?"
    ],
    "interviewQuestions": [
      "What is Belady's Anomaly in page replacement?",
      "Trace LRU with 3 initially empty frames on the reference string `7, 0, 1, 2, 0, 3, 0, 4, 2, 3`: how many total page faults occur?",
      "Why does a full sequential scan of a huge 50 GB file (e.g., `grep` or backup) catastrophically pollute a naive single-queue LRU page cache, and how does Linux prevent it?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "os-mod-17-core",
    "subject": "os",
    "topicId": "os-mod-17",
    "topic": "Virtual Memory & Thrashing",
    "section": "OS Module 17",
    "title": "Virtual Memory & Thrashing",
    "content": "Virtual memory gives each process its own large, isolated address space that can exceed physical RAM by loading pages lazily from disk on demand (Demand Paging). When combined working sets exceed physical RAM, the system suffers Thrashing—spending most of its time swapping pages instead of running code.\n\nKey Points:\n• Demand paging allocates physical RAM lazily on first access; clean pages (Dirty=0) can be discarded instantly on eviction without writing to disk.\n• Thrashing happens when active working sets exceed physical RAM, causing constant page faults and collapsing CPU utilization; the fix is suspending/swapping out processes.\n• Linux supports memory overcommit (letting malloc/fork succeed optimistically) and invokes the OOM Killer when physical RAM and swap are truly exhausted.",
    "keyConcepts": [
      "virtual memory & thrashing",
      "demand paging allocates physical ram lazily on first access; clean pages (dirty=0) can be discarded instantly on eviction without writing to disk.",
      "thrashing happens when active working sets exceed physical ram, causing constant page faults and collapsing cpu utilization; the fix is suspending/swapping out processes.",
      "linux supports memory overcommit (letting malloc/fork succeed optimistically) and invokes the oom killer when physical ram and swap are truly exhausted."
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-17-compare",
    "subject": "os",
    "topicId": "os-mod-17",
    "topic": "Virtual Memory & Thrashing",
    "section": "OS Module 17 · Trade-offs",
    "title": "Page Fault Lifecycle, Minor vs Major Faults, Thrashing, mmap & OOM Killer",
    "content": "Demand Paging loads pages on first access: MMU trap -> validate VMA -> pick frame/evict dirty victim -> load/zero-fill -> mark PTE Valid -> restart instruction. Minor faults require zero disk I/O; Major faults stall milliseconds on disk/swap (`majflt`). Thrashing occurs when active Working Sets exceed physical RAM, fixed by suspending/swapping processes (or PFF tuning). Linux uses memory overcommit (`AnonRSS` vs `FileRSS`) and invokes the OOM Killer (exit 137 in containers) when RAM+swap exhaust; `mlock()` pins critical pages.",
    "keyConcepts": [
      "demand paging",
      "page fault",
      "minor fault",
      "major fault",
      "thrashing",
      "working set",
      "pff",
      "mmap",
      "anonymous memory",
      "oom killer",
      "overcommit",
      "mlock"
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-17-qa",
    "subject": "os",
    "topicId": "os-mod-17",
    "topic": "Virtual Memory & Thrashing",
    "section": "OS Module 17 · Interview Q&A",
    "title": "Virtual Memory & Thrashing — High-Yield Interview Q&A",
    "content": "Q: What is Demand Paging?\nA: Loading a page into physical RAM lazily ONLY when the running program actually accesses an address in that page and triggers a page fault — Programs typically touch only a fraction of their code/data at startup; demand paging makes launch fast and saves physical RAM.\n\nQ: Trace the lifecycle of a valid Page Fault from initial memory access to resuming execution:\nA: MMU sees Valid=0 & traps to kernel -> kernel checks VMA legality -> picks free frame (or evicts victim, writing if dirty) -> loads page from disk/zero-fills -> updates PTE Valid=1 -> restarts faulted instruction — Once the kernel updates the PTE and wakes the process, the CPU restarts the exact faulted instruction transparently.\n\nQ: Why does Linux allow Memory Overcommit by default (`vm.overcommit_memory=0`), and why does `fork()` depend on it?\nA: Large apps (like JVM/Redis) reserve huge virtual spaces (`malloc`/`fork`) that are mostly untouched or COW-shared; without overcommit, a 16 GB process couldn't even `fork()` + `exec()` on a 20 GB host — Overcommit assumes processes won't fault in 100% of their virtual reservations simultaneously; the OOM Killer acts as the safety valve if real physical demand exceeds RAM+swap.",
    "keyConcepts": [
      "what is demand paging?",
      "trace the lifecycle of a valid page fault from initial memory access to resuming execution:",
      "why does linux allow memory overcommit by default (`vm.overcommit_memory=0`), and why does `fork()` depend on it?"
    ],
    "interviewQuestions": [
      "What is Demand Paging?",
      "Trace the lifecycle of a valid Page Fault from initial memory access to resuming execution:",
      "Why does Linux allow Memory Overcommit by default (`vm.overcommit_memory=0`), and why does `fork()` depend on it?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "os-mod-18-core",
    "subject": "os",
    "topicId": "os-mod-18",
    "topic": "File Systems & Storage Abstraction",
    "section": "OS Module 18",
    "title": "File Systems & Storage Abstraction",
    "content": "A file system organizes raw disk blocks into named files and directories. In UNIX/Linux, each file is represented by an Inode (storing metadata and data block pointers, while filenames live in directory entries), with journaling and `fsync()` ensuring updates survive crashes safely.\n\nKey Points:\n• A UNIX Inode stores metadata and block pointers—never the filename; filenames live in directory entries so multiple hard links can reference one inode.\n• Deleting (`unlink`) a file decrements its link count, but disk blocks are freed only when `st_nlink == 0` AND no process still holds an open file descriptor to it.\n• Journaling writes metadata intent to a write-ahead log before modifying filesystem structures for fast crash recovery; databases call `fsync()` to flush dirty page-cache buffers to durable storage.",
    "keyConcepts": [
      "file systems & storage abstraction",
      "a unix inode stores metadata and block pointers—never the filename; filenames live in directory entries so multiple hard links can reference one inode.",
      "deleting (`unlink`) a file decrements its link count, but disk blocks are freed only when `st_nlink == 0` and no process still holds an open file descriptor to it.",
      "journaling writes metadata intent to a write-ahead log before modifying filesystem structures for fast crash recovery; databases call `fsync()` to flush dirty page-cache buffers to durable storage."
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-18-compare",
    "subject": "os",
    "topicId": "os-mod-18",
    "topic": "File Systems & Storage Abstraction",
    "section": "OS Module 18 · Trade-offs",
    "title": "Inodes, Hard vs Soft Links, Open Unlinked Files, Journaling & fsync",
    "content": "An Inode holds metadata and block pointers (12 direct + indirect or Extents in ext4/XFS), while filenames reside in directory entries. Hard links share one Inode inside a single filesystem; Soft links have their own Inode storing a path string and break if the target is deleted. `rm`/`unlink()` frees disk blocks only once `st_nlink == 0` AND all open FDs close. VFS unifies filesystems; Journaling ensures crash consistency; Write-Back cache relies on `fsync()`/`fdatasync()` and temp-fsync-rename for durability (`O_DIRECT` bypasses OS cache).",
    "keyConcepts": [
      "inode",
      "hard link",
      "soft link",
      "symbolic link",
      "unlink",
      "vfs",
      "journaling",
      "extents",
      "dentry",
      "write through",
      "write back",
      "fsync",
      "fdatasync",
      "o_direct"
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-18-qa",
    "subject": "os",
    "topicId": "os-mod-18",
    "topic": "File Systems & Storage Abstraction",
    "section": "OS Module 18 · Interview Q&A",
    "title": "File Systems & Storage Abstraction — High-Yield Interview Q&A",
    "content": "Q: What is stored inside a standard UNIX Inode, and what crucial piece of information is deliberately NOT stored in it?\nA: Stores metadata (permissions, owner, size, timestamps, link count, data block pointers); does NOT store the human-readable filename (which lives in directory entries) — Decoupling filenames (in directory entries) from metadata/data (in the Inode) allows multiple paths (hard links) to reference the exact same file.\n\nQ: Suppose a web server has an open file descriptor to `app.log`, and an admin runs `rm app.log`. Why is disk space NOT freed yet, and why do writes to that FD still succeed?\nA: `rm` calls `unlink()`, which removes the directory name and drops `st_nlink` to 0, but the kernel frees data blocks only after the LAST open file descriptor referencing that Inode is closed — This is a classic production gotcha (\"disk 100% full but `du` shows free space\"): a daemon still holds an unlinked open log FD (`lsof | grep deleted`).\n\nQ: Why does updating a config file atomically in production use `write(tmp) -> fsync(tmp) -> rename(tmp, target) -> fsync(dir)` instead of overwriting `target` in place?\nA: Overwriting in place can leave a truncated or half-written file on crash or concurrent read; POSIX `rename()` atomically swaps the directory pointer to the complete durable new inode, and `fsync(dir)` persists the directory update — The write-temp-fsync-rename-fsync(dir) pattern is the gold standard for crash-safe atomic file replacement.",
    "keyConcepts": [
      "what is stored inside a standard unix inode, and what crucial piece of information is deliberately not stored in it?",
      "suppose a web server has an open file descriptor to `app.log`, and an admin runs `rm app.log`. why is disk space not freed yet, and why do writes to that fd still succeed?",
      "why does updating a config file atomically in production use `write(tmp) -> fsync(tmp) -> rename(tmp, target) -> fsync(dir)` instead of overwriting `target` in place?"
    ],
    "interviewQuestions": [
      "What is stored inside a standard UNIX Inode, and what crucial piece of information is deliberately NOT stored in it?",
      "Suppose a web server has an open file descriptor to `app.log`, and an admin runs `rm app.log`. Why is disk space NOT freed yet, and why do writes to that FD still succeed?",
      "Why does updating a config file atomically in production use `write(tmp) -> fsync(tmp) -> rename(tmp, target) -> fsync(dir)` instead of overwriting `target` in place?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "os-mod-19-core",
    "subject": "os",
    "topicId": "os-mod-19",
    "topic": "Storage Systems, Disk Scheduling & RAID",
    "section": "OS Module 19",
    "title": "Storage Systems, Disk Scheduling & RAID",
    "content": "Storage systems manage how read/write requests reach disks and how RAID arrays protect against drive failure. Spinning HDDs use scheduling like SCAN/C-LOOK to cut mechanical seek time, whereas SSDs/NVMe have no moving parts and use parallel queues (`blk-mq`) alongside RAID striping, mirroring, or parity.\n\nKey Points:\n• For spinning HDDs, random I/O is bottlenecked by mechanical seek time and rotational latency; SSTF reduces average seek but can starve distant tracks, whereas SCAN/C-LOOK guarantee bounded service.\n• SSDs and NVMe drives have no moving heads, so elevator algorithms are unnecessary; modern kernels use multi-queue (`blk-mq`) dispatch across CPU cores.\n• RAID 0 offers speed with zero redundancy, RAID 1/10 trade 50% capacity for fast rebuilds and fault tolerance, and RAID 5/6 use distributed parity (with RAID 5 vulnerable to the write-hole on power loss).",
    "keyConcepts": [
      "storage systems, disk scheduling & raid",
      "for spinning hdds, random i/o is bottlenecked by mechanical seek time and rotational latency; sstf reduces average seek but can starve distant tracks, whereas scan/c-look guarantee bounded service.",
      "ssds and nvme drives have no moving heads, so elevator algorithms are unnecessary; modern kernels use multi-queue (`blk-mq`) dispatch across cpu cores.",
      "raid 0 offers speed with zero redundancy, raid 1/10 trade 50% capacity for fast rebuilds and fault tolerance, and raid 5/6 use distributed parity (with raid 5 vulnerable to the write-hole on power loss)."
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-19-compare",
    "subject": "os",
    "topicId": "os-mod-19",
    "topic": "Storage Systems, Disk Scheduling & RAID",
    "section": "OS Module 19 · Trade-offs",
    "title": "HDD Scheduling (SSTF/SCAN/C-LOOK), NVMe blk-mq/FTL & RAID Trade-Offs",
    "content": "HDD random I/O is dominated by mechanical seek + rotational latency; SSTF risks starvation while SCAN/C-SCAN/C-LOOK bound wait times. SSDs/NVMe have no moving heads, replacing elevator algorithms with parallel `blk-mq` queues (though sequential writes still cut FTL garbage-collection write amplification, helped by TRIM and leaving >10% free space). RAID 0 = speed/no redundancy; RAID 1/10 = 50% capacity + fast writes/rebuilds; RAID 5 = `N-1` capacity, single-parity write penalty & write hole; RAID 6 = `N-2` surviving 2 drives.",
    "keyConcepts": [
      "disk scheduling",
      "seek time",
      "sstf",
      "scan",
      "c-scan",
      "c-look",
      "ssd",
      "nvme",
      "blk-mq",
      "ftl",
      "trim",
      "raid 0",
      "raid 1",
      "raid 5",
      "raid 6",
      "raid 10",
      "write hole"
    ],
    "interviewQuestions": [],
    "sourceId": "ostep"
  },
  {
    "id": "os-mod-19-qa",
    "subject": "os",
    "topicId": "os-mod-19",
    "topic": "Storage Systems, Disk Scheduling & RAID",
    "section": "OS Module 19 · Interview Q&A",
    "title": "Storage Systems, Disk Scheduling & RAID — High-Yield Interview Q&A",
    "content": "Q: What are the three components of mechanical Hard Disk Drive (HDD) access time, and which one dominates random I/O latency?\nA: Seek Time (arm movement to track—dominant bottleneck), Rotational Latency (platter spin to sector), and Transfer Time — Mechanical head movement (seek + rotation, ~5–12 ms) is orders of magnitude slower than sequential byte transfer once positioned.\n\nQ: How do SCAN, C-SCAN, and C-LOOK differ in HDD arm scheduling?\nA: SCAN sweeps back and forth to disk edges; C-SCAN services in one direction only and jumps back to 0 (uniform wait); C-LOOK stops at the last pending request in each direction instead of hitting empty disk edges — C-LOOK avoids wasted travel to empty boundary cylinders while preserving bounded, uniform waiting times.\n\nQ: What is the \"Write Hole\" problem in software RAID 5?\nA: If power fails mid-stripe update after data is written but before parity is updated (or vice versa), parity and data become inconsistent—corrupting recovery silently if a disk later fails — Solved via battery-backed NVRAM write caches, write-intent bitmaps, or copy-on-write RAID-Z (ZFS) where stripes are never overwritten in place.",
    "keyConcepts": [
      "what are the three components of mechanical hard disk drive (hdd) access time, and which one dominates random i/o latency?",
      "how do scan, c-scan, and c-look differ in hdd arm scheduling?",
      "what is the \"write hole\" problem in software raid 5?"
    ],
    "interviewQuestions": [
      "What are the three components of mechanical Hard Disk Drive (HDD) access time, and which one dominates random I/O latency?",
      "How do SCAN, C-SCAN, and C-LOOK differ in HDD arm scheduling?",
      "What is the \"Write Hole\" problem in software RAID 5?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "os-mod-20-core",
    "subject": "os",
    "topicId": "os-mod-20",
    "topic": "I/O Systems, Interrupts & Async I/O",
    "section": "OS Module 20",
    "title": "I/O Systems, Interrupts & Async I/O",
    "content": "The OS I/O subsystem bridges CPU/RAM and slower peripheral devices using Polling, Interrupts, or Direct Memory Access (DMA) so the CPU isn't stuck copying bytes. For high-concurrency network and file I/O, modern servers use `epoll()`, zero-copy `sendfile()`, and asynchronous `io_uring`.\n\nKey Points:\n• DMA lets peripherals transfer large blocks directly to/from RAM and interrupt the CPU only once at completion, freeing the CPU from byte-by-byte copying.\n• Linux splits interrupt handling into a fast Top Half (hardware acknowledgment) and deferred Bottom Half (SoftIRQ/workqueue) so other interrupts aren't blocked.\n• epoll() scales to 100k+ connections in O(ready events) instead of O(N) FD scanning like select()/poll(); io_uring enables true async submission/completion ring buffers, and sendfile() avoids user-space copies.",
    "keyConcepts": [
      "i/o systems, interrupts & async i/o",
      "dma lets peripherals transfer large blocks directly to/from ram and interrupt the cpu only once at completion, freeing the cpu from byte-by-byte copying.",
      "linux splits interrupt handling into a fast top half (hardware acknowledgment) and deferred bottom half (softirq/workqueue) so other interrupts aren't blocked.",
      "epoll() scales to 100k+ connections in o(ready events) instead of o(n) fd scanning like select()/poll(); io_uring enables true async submission/completion ring buffers, and sendfile() avoids user-space copies."
    ],
    "interviewQuestions": [],
    "sourceId": "linux-man-pages"
  },
  {
    "id": "os-mod-20-compare",
    "subject": "os",
    "topicId": "os-mod-20",
    "topic": "I/O Systems, Interrupts & Async I/O",
    "section": "OS Module 20 · Trade-offs",
    "title": "DMA, Interrupt Top/Bottom Halves, epoll vs select/poll, sendfile & io_uring",
    "content": "DMA transfers whole I/O blocks directly between devices and RAM, interrupting the CPU once on completion (with cache coherency snooping/flushes). Linux splits ISRs into a fast Top Half (hard IRQ ack) and deferred Bottom Half (SoftIRQ/workqueue). `epoll()` scales to C10K+ sockets in `O(ready)` instead of `O(N)` FD scanning in `select()`/`poll()`; `EPOLLET` edge-triggered requires draining until `EAGAIN`. `sendfile()` (with `kTLS`) enables zero-copy file-to-NIC streaming; `io_uring` provides shared ring buffers for true async file & socket I/O.",
    "keyConcepts": [
      "dma",
      "polling",
      "interrupt",
      "top half",
      "bottom half",
      "mmio",
      "block vs character",
      "select",
      "poll",
      "epoll",
      "edge triggered",
      "sendfile",
      "zero copy",
      "io_uring",
      "readv",
      "writev",
      "napi"
    ],
    "interviewQuestions": [],
    "sourceId": "linux-man-pages"
  },
  {
    "id": "os-mod-20-qa",
    "subject": "os",
    "topicId": "os-mod-20",
    "topic": "I/O Systems, Interrupts & Async I/O",
    "section": "OS Module 20 · Interview Q&A",
    "title": "I/O Systems, Interrupts & Async I/O — High-Yield Interview Q&A",
    "content": "Q: How do Programmed I/O (Polling), Interrupt-Driven I/O, and Direct Memory Access (DMA) differ?\nA: Polling busy-waits CPU checking device status; Interrupt-Driven lets CPU run other work until device IRQs per byte/word; DMA transfers whole blocks directly between device & RAM and interrupts CPU only once when done — DMA frees the CPU from copying every word between peripheral buffers and RAM during high-throughput disk or network transfers.\n\nQ: Why does Linux split hardware interrupt handling into a \"Top Half\" (Hard IRQ) and a \"Bottom Half\" (SoftIRQ / Workqueue)?\nA: The Top Half runs briefly with interrupts disabled to acknowledge hardware and grab status; heavy work (like TCP/IP packet processing) is deferred to the Bottom Half with interrupts re-enabled so other IRQs aren't missed — Keeping hard-IRQ sections microsecond-short prevents timer ticks, audio, and storage interrupts from stalling.\n\nQ: How does Linux `io_uring` improve upon both `epoll()` and legacy POSIX AIO?\nA: It shares lock-free Submission and Completion ring buffers between user and kernel space, supporting true asynchronous file AND socket I/O in batches with near-zero syscall overhead — Applications queue dozens of I/O operations into the submission ring and reap completions from the completion ring—even polling in kernel space (`SQPOLL`) with zero syscalls on hot paths.",
    "keyConcepts": [
      "how do programmed i/o (polling), interrupt-driven i/o, and direct memory access (dma) differ?",
      "why does linux split hardware interrupt handling into a \"top half\" (hard irq) and a \"bottom half\" (softirq / workqueue)?",
      "how does linux `io_uring` improve upon both `epoll()` and legacy posix aio?"
    ],
    "interviewQuestions": [
      "How do Programmed I/O (Polling), Interrupt-Driven I/O, and Direct Memory Access (DMA) differ?",
      "Why does Linux split hardware interrupt handling into a \"Top Half\" (Hard IRQ) and a \"Bottom Half\" (SoftIRQ / Workqueue)?",
      "How does Linux `io_uring` improve upon both `epoll()` and legacy POSIX AIO?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "dbms-mod-1-core",
    "subject": "dbms",
    "topicId": "dbms-mod-1",
    "topic": "DBMS Architecture & Relational Model",
    "section": "DBMS Module 1",
    "title": "DBMS Architecture & Relational Model",
    "content": "A Relational Database Management System (RDBMS) organizes data into structured tables (relations) of rows and columns while enforcing integrity rules and safe concurrent access. It separates external application views, the logical table schema, and physical disk storage so storage tuning does not break queries.\n\nKey Points:\n• Logical data independence lets you evolve conceptual tables without breaking external views; physical data independence lets you add indexes or tune storage without rewriting SQL.\n• A candidate key is a minimal superkey; one candidate key becomes the primary key (unique and NOT NULL), while others serve as alternate/unique keys.\n• Foreign keys enforce referential integrity between child and parent tables using RESTRICT, CASCADE, or SET NULL rules.",
    "keyConcepts": [
      "dbms architecture & relational model",
      "data independence",
      "primary key",
      "candidate key",
      "superkey",
      "foreign key",
      "referential integrity"
    ],
    "interviewQuestions": [],
    "sourceId": "silberschatz-dbsc-7e"
  },
  {
    "id": "dbms-mod-1-compare",
    "subject": "dbms",
    "topicId": "dbms-mod-1",
    "topic": "DBMS Architecture & Relational Model",
    "section": "DBMS Module 1 · Trade-offs",
    "title": "Surrogate vs Natural Keys & Superkey vs Candidate Key",
    "content": "A Superkey is any set of columns that uniquely identifies a row, whereas a Candidate Key is a minimal superkey with no redundant columns. Natural keys (like email or SSN) carry real-world meaning and can change or leak PII into foreign keys, while surrogate keys (BIGINT or UUIDv7) stay immutable so foreign keys never need cascading updates.",
    "keyConcepts": [
      "surrogate key",
      "natural key",
      "superkey",
      "candidate key",
      "primary key",
      "unique constraint",
      "uuid"
    ],
    "interviewQuestions": [],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "dbms-mod-1-qa",
    "subject": "dbms",
    "topicId": "dbms-mod-1",
    "topic": "DBMS Architecture & Relational Model",
    "section": "DBMS Module 1 · Interview Q&A",
    "title": "DBMS Architecture & Relational Model — High-Yield Interview Q&A",
    "content": "Q: What is the difference between a Superkey, Candidate Key, and Primary Key?\nA: Any column set that uniquely identifies rows is a Superkey; a minimal Superkey with no extra columns is a Candidate Key; and the chosen Candidate Key is the Primary Key.\n\nQ: Why do backend teams prefer Surrogate Keys (BIGINT/UUIDv7) over Natural Keys as primary keys?\nA: Natural keys like emails can change or contain PII, whereas immutable surrogate keys prevent cascading foreign-key rewrites and keep clustered B+ trees append-friendly.\n\nQ: Why does a DBMS manage its own Buffer Pool instead of relying only on the OS page cache?\nA: The DBMS needs custom eviction policies, page pinning, and strict WAL write-ordering before flushing dirty data pages.",
    "keyConcepts": [
      "difference between superkey candidate key primary key",
      "surrogate vs natural key",
      "buffer pool vs os page cache"
    ],
    "interviewQuestions": [
      "What is the difference between a Superkey, Candidate Key, and Primary Key?",
      "Why do backend teams prefer Surrogate Keys over Natural Keys as primary keys?",
      "Why does a DBMS manage its own Buffer Pool instead of relying only on the OS page cache?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "dbms-mod-2-core",
    "subject": "dbms",
    "topicId": "dbms-mod-2",
    "topic": "ER Modeling & Relational Mapping",
    "section": "DBMS Module 2",
    "title": "ER Modeling & Relational Mapping",
    "content": "Entity-Relationship (ER) modeling is a blueprint technique for designing entities, their attributes, and how they connect (1:1, 1:N, M:N) before writing SQL tables. Following systematic mapping rules turns ER diagrams into clean relational schemas without redundant columns or orphan records.\n\nKey Points:\n• Map M:N relationships to a separate junction table containing foreign keys to both participating tables.\n• Map 1:N relationships by placing the parent's foreign key on the N-side child table.\n• Map weak entities with a composite key combining the owner's primary key and the weak entity's partial discriminator.",
    "keyConcepts": [
      "er model",
      "entity relationship",
      "weak entity",
      "many to many",
      "one to many",
      "junction table",
      "total participation"
    ],
    "interviewQuestions": [],
    "sourceId": "silberschatz-dbsc-7e"
  },
  {
    "id": "dbms-mod-2-compare",
    "subject": "dbms",
    "topicId": "dbms-mod-2",
    "topic": "ER Modeling & Relational Mapping",
    "section": "DBMS Module 2 · Trade-offs",
    "title": "Strong vs Weak Entities & Single-Table vs Class-Table Inheritance",
    "content": "A Strong Entity has its own independent primary key, whereas a Weak Entity depends on an owner entity's primary key plus a partial key under total participation. When mapping inheritance hierarchies, Single-Table Inheritance avoids JOINs on reads at the cost of nullable columns, while Class-Table Inheritance enforces strict NOT NULL constraints across subclass tables at the cost of JOINs.",
    "keyConcepts": [
      "strong entity",
      "weak entity",
      "single table inheritance",
      "class table inheritance",
      "polymorphic association",
      "self-referencing foreign key"
    ],
    "interviewQuestions": [],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "dbms-mod-2-qa",
    "subject": "dbms",
    "topicId": "dbms-mod-2",
    "topic": "ER Modeling & Relational Mapping",
    "section": "DBMS Module 2 · Interview Q&A",
    "title": "ER Modeling & Relational Mapping — High-Yield Interview Q&A",
    "content": "Q: How do you map a Many-to-Many (M:N) relationship into SQL tables?\nA: Create a bridge/junction table holding foreign keys to both entities, usually with a composite unique constraint or primary key on the pair.\n\nQ: How do you model a hierarchical employee-manager relationship in one table?\nA: Add a self-referencing foreign key `manager_id` pointing back to `employees(id)`.\n\nQ: Why are polymorphic associations (`entity_type, entity_id`) discouraged in strict SQL schemas?\nA: A single `entity_id` column cannot have a database-enforced foreign key pointing to multiple parent tables.",
    "keyConcepts": [
      "many to many junction table",
      "self referencing foreign key",
      "polymorphic association"
    ],
    "interviewQuestions": [
      "How do you map a Many-to-Many relationship into SQL tables?",
      "How do you model an employee-manager hierarchy?",
      "Why are polymorphic associations discouraged?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "dbms-mod-3-core",
    "subject": "dbms",
    "topicId": "dbms-mod-3",
    "topic": "SQL Fundamentals & Aggregations",
    "section": "DBMS Module 3",
    "title": "SQL Fundamentals & Aggregations",
    "content": "SQL queries declare what rows and summaries you want from relational tables using filtering, grouping, and sorting clauses. Understanding logical execution order (`FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT`) and SQL's three-valued `NULL` logic prevents the most common interview query bugs.\n\nKey Points:\n• WHERE filters individual rows before grouping; HAVING filters grouped aggregates after GROUP BY.\n• In SQL three-valued logic, `col = NULL` returns UNKNOWN (never TRUE); always use `IS NULL` or `COALESCE()`.\n• `COUNT(*)` counts all rows including NULLs, whereas `COUNT(col)` skips NULLs.",
    "keyConcepts": [
      "sql execution order",
      "where vs having",
      "group by",
      "null logic",
      "coalesce",
      "count(*)",
      "delete vs truncate vs drop"
    ],
    "interviewQuestions": [],
    "sourceId": "sql-standard-iso-9075"
  },
  {
    "id": "dbms-mod-3-compare",
    "subject": "dbms",
    "topicId": "dbms-mod-3",
    "topic": "SQL Fundamentals & Aggregations",
    "section": "DBMS Module 3 · Trade-offs",
    "title": "WHERE vs HAVING & DELETE vs TRUNCATE vs DROP",
    "content": "`WHERE` filters rows before grouping and cannot reference aggregate functions, whereas `HAVING` filters groups after `GROUP BY`. `DELETE` removes selected rows transactionally (supports `WHERE` and rollback), `TRUNCATE` quickly deallocates all table pages keeping the schema, and `DROP` deletes both data and table metadata.",
    "keyConcepts": [
      "where vs having",
      "delete vs truncate",
      "truncate vs drop",
      "offset pagination",
      "keyset pagination"
    ],
    "interviewQuestions": [],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "dbms-mod-3-qa",
    "subject": "dbms",
    "topicId": "dbms-mod-3",
    "topic": "SQL Fundamentals & Aggregations",
    "section": "DBMS Module 3 · Interview Q&A",
    "title": "SQL Fundamentals & Aggregations — High-Yield Interview Q&A",
    "content": "Q: Why does `WHERE col = NULL` return zero rows?\nA: SQL uses three-valued logic (`TRUE`, `FALSE`, `UNKNOWN`), and comparing anything to `NULL` with `=` yields `UNKNOWN`; use `IS NULL` instead.\n\nQ: What is the difference between `DELETE`, `TRUNCATE`, and `DROP`?\nA: `DELETE` removes filtered rows with full row-level logging, `TRUNCATE` rapidly deallocates all rows/pages keeping table structure, and `DROP` removes the entire table.\n\nQ: Why is deep `OFFSET` pagination slow, and what replaces it?\nA: `OFFSET N` still scans and discards N rows; keyset/cursor pagination (`WHERE id > last_id ORDER BY id LIMIT 20`) runs in O(log N) via an index.",
    "keyConcepts": [
      "where col = null",
      "delete truncate drop",
      "offset vs keyset pagination"
    ],
    "interviewQuestions": [
      "Why does WHERE col = NULL return zero rows?",
      "Compare DELETE, TRUNCATE, and DROP.",
      "Why is deep OFFSET pagination slow?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "dbms-mod-4-core",
    "subject": "dbms",
    "topicId": "dbms-mod-4",
    "topic": "SQL Joins, Subqueries & Set Operations",
    "section": "DBMS Module 4",
    "title": "SQL Joins, Subqueries & Set Operations",
    "content": "SQL joins and subqueries combine related rows across normalized tables based on matching keys or existence conditions. Picking the right join type, placing outer-join filters properly in `ON` vs `WHERE`, and avoiding `NOT IN` NULL traps are core SQL interview essentials.\n\nKey Points:\n• Putting a right-table filter in `WHERE` after a `LEFT JOIN` drops unmatched NULL rows and silently turns it into an `INNER JOIN`; put right-table predicates inside `ON`.\n• `NOT IN` returns zero rows if the subquery contains any `NULL`; prefer `NOT EXISTS` for safe anti-joins.\n• `UNION` deduplicates rows via sort/hash, whereas `UNION ALL` appends results directly and is faster.",
    "keyConcepts": [
      "inner join",
      "left join",
      "full outer join",
      "self join",
      "exists vs in",
      "not in null trap",
      "union vs union all"
    ],
    "interviewQuestions": [],
    "sourceId": "postgresql-docs"
  },
  {
    "id": "dbms-mod-4-compare",
    "subject": "dbms",
    "topicId": "dbms-mod-4",
    "topic": "SQL Joins, Subqueries & Set Operations",
    "section": "DBMS Module 4 · Trade-offs",
    "title": "EXISTS vs IN, UNION vs UNION ALL & ON vs WHERE",
    "content": "`EXISTS` short-circuits on the first matching row and stays safe around NULLs, whereas `NOT IN` silently returns empty results if any subquery value is NULL. `UNION ALL` skips deduplication overhead and preserves speed when duplicates are impossible, unlike `UNION` which sorts or hashes to remove duplicates.",
    "keyConcepts": [
      "exists vs in",
      "union vs union all",
      "on vs where",
      "correlated subquery",
      "lateral join"
    ],
    "interviewQuestions": [],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "dbms-mod-4-qa",
    "subject": "dbms",
    "topicId": "dbms-mod-4",
    "topic": "SQL Joins, Subqueries & Set Operations",
    "section": "DBMS Module 4 · Interview Q&A",
    "title": "SQL Joins, Subqueries & Set Operations — High-Yield Interview Q&A",
    "content": "Q: Why can filtering the right table in `WHERE` break a `LEFT JOIN`?\nA: Unmatched rows have `NULL` in right-table columns, so `WHERE right.col = 'X'` evaluates to UNKNOWN and discards them—filter inside `ON` instead.\n\nQ: Why is `NOT EXISTS` safer than `NOT IN`?\nA: If the subquery returns even one `NULL`, `x NOT IN (1, NULL)` evaluates to `UNKNOWN` and returns zero rows, whereas `NOT EXISTS` checks row existence cleanly.\n\nQ: What causes join fanout overcounting?\nA: Joining a 1-side table to a 1:N child table before `SUM()` multiplies parent values by the number of child rows; aggregate in CTEs before joining.",
    "keyConcepts": [
      "left join on vs where",
      "not exists vs not in",
      "join fanout"
    ],
    "interviewQuestions": [
      "Why can filtering the right table in WHERE break a LEFT JOIN?",
      "Why is NOT EXISTS safer than NOT IN?",
      "What causes join fanout overcounting?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "dbms-mod-5-core",
    "subject": "dbms",
    "topicId": "dbms-mod-5",
    "topic": "Window Functions, CTEs & Views",
    "section": "DBMS Module 5",
    "title": "Window Functions, CTEs & Views",
    "content": "Window functions compute rankings, moving averages, and row-to-row comparisons across partitions without collapsing rows like `GROUP BY` does. Common Table Expressions (CTEs) break complex multi-step queries into readable blocks and enable recursive tree traversals.\n\nKey Points:\n• `ROW_NUMBER()` gives unique sequential IDs, `RANK()` leaves gaps on ties, and `DENSE_RANK()` assigns consecutive ranks without gaps.\n• `LAG()` and `LEAD()` read previous/next rows in a partition without needing expensive self-joins.\n• Standard views execute on read, whereas materialized views persist cached results on disk until refreshed.",
    "keyConcepts": [
      "window functions",
      "row_number",
      "rank",
      "dense_rank",
      "lag",
      "lead",
      "cte",
      "recursive cte",
      "materialized view"
    ],
    "interviewQuestions": [],
    "sourceId": "postgresql-docs"
  },
  {
    "id": "dbms-mod-5-compare",
    "subject": "dbms",
    "topicId": "dbms-mod-5",
    "topic": "Window Functions, CTEs & Views",
    "section": "DBMS Module 5 · Trade-offs",
    "title": "ROW_NUMBER vs RANK vs DENSE_RANK & View vs Materialized View",
    "content": "For tied values `[100, 100, 90]`, `ROW_NUMBER()` outputs `1, 2, 3`, `RANK()` outputs `1, 1, 3`, and `DENSE_RANK()` outputs `1, 1, 2` (making `DENSE_RANK() = 2` ideal for 'Nth highest distinct salary'). Standard views always return fresh data by running the query per read, while materialized views serve precomputed disk results in milliseconds at the cost of refresh lag.",
    "keyConcepts": [
      "row_number vs rank vs dense_rank",
      "view vs materialized view",
      "rows vs range frame",
      "refresh materialized view concurrently"
    ],
    "interviewQuestions": [],
    "sourceId": "postgresql-docs"
  },
  {
    "id": "dbms-mod-5-qa",
    "subject": "dbms",
    "topicId": "dbms-mod-5",
    "topic": "Window Functions, CTEs & Views",
    "section": "DBMS Module 5 · Interview Q&A",
    "title": "Window Functions, CTEs & Views — High-Yield Interview Q&A",
    "content": "Q: How do you find the 2nd highest distinct salary per department using window functions?\nA: Compute `DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rnk` inside a CTE and filter `WHERE rnk = 2` in the outer query.\n\nQ: Why must you wrap window functions in a CTE before filtering on the rank?\nA: Because `WHERE` executes before window functions; only outer queries or `QUALIFY` (in dialects that support it) can filter window outputs.\n\nQ: Why does `LAST_VALUE()` with `ORDER BY` often return the current row's value?\nA: Because the default window frame ends at `CURRENT ROW`; explicitly specify `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`.",
    "keyConcepts": [
      "second highest salary dense_rank",
      "why wrap window function in cte",
      "last_value window frame"
    ],
    "interviewQuestions": [
      "How do you find the 2nd highest distinct salary per department?",
      "Why wrap window functions in a CTE before filtering?",
      "Why does LAST_VALUE often return the current row?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "dbms-mod-6-core",
    "subject": "dbms",
    "topicId": "dbms-mod-6",
    "topic": "Relational Algebra & Query Execution",
    "section": "DBMS Module 6",
    "title": "Relational Algebra & Query Execution",
    "content": "Relational algebra defines the mathematical operators (Selection, Projection, Join, Set Difference, Division) that a SQL engine compiles queries into before execution. A cost-based optimizer rewrites the logical plan (such as pushing filters down) and picks the cheapest physical join algorithm using table statistics.\n\nKey Points:\n• Selection (σ) filters rows (`WHERE`), Projection (π) picks columns (`SELECT`), and Division (÷) solves universal 'for all' queries.\n• Pushing selections and projections down below joins shrinks intermediate data sizes dramatically.\n• Hash Join runs in O(M + N) for unsorted equi-joins; Sort-Merge Join wins on pre-sorted inputs; Index Nested-Loop Join wins when the outer input is tiny.",
    "keyConcepts": [
      "relational algebra",
      "query optimizer",
      "predicate pushdown",
      "hash join",
      "sort-merge join",
      "nested loop join",
      "volcano iterator"
    ],
    "interviewQuestions": [],
    "sourceId": "ramakrishnan-dbms-3e"
  },
  {
    "id": "dbms-mod-6-compare",
    "subject": "dbms",
    "topicId": "dbms-mod-6",
    "topic": "Relational Algebra & Query Execution",
    "section": "DBMS Module 6 · Trade-offs",
    "title": "Hash Join vs Sort-Merge Join vs Index Nested-Loop Join",
    "content": "Hash Join builds an in-memory hash table on the smaller input for O(M + N) unsorted equi-joins, whereas Sort-Merge Join avoids hash tables when both inputs are already sorted by index or when non-equality/ordered output is needed. Index Nested-Loop Join outperforms both when the outer side has only a few rows and the inner table is indexed on the join key.",
    "keyConcepts": [
      "hash join vs sort-merge join",
      "index nested loop join",
      "grace hash join",
      "external merge sort",
      "work_mem"
    ],
    "interviewQuestions": [],
    "sourceId": "ramakrishnan-dbms-3e"
  },
  {
    "id": "dbms-mod-6-qa",
    "subject": "dbms",
    "topicId": "dbms-mod-6",
    "topic": "Relational Algebra & Query Execution",
    "section": "DBMS Module 6 · Interview Q&A",
    "title": "Relational Algebra & Query Execution — High-Yield Interview Q&A",
    "content": "Q: Why does Predicate Pushdown speed up SQL queries so effectively?\nA: Filtering rows before a join shrinks the inputs hashed, sorted, or probed by downstream operators and allows base-table index scans.\n\nQ: When can a Hash Join NOT be used?\nA: For non-equality (theta) joins like `BETWEEN` or `<`, because hash buckets only match exact equality.\n\nQ: What happens if a Hash Join or Sort exceeds `work_mem`?\nA: The engine spills intermediate runs or Grace Hash buckets to temporary disk files, sharply increasing query latency.",
    "keyConcepts": [
      "predicate pushdown",
      "when hash join cannot be used",
      "grace hash join work_mem spill"
    ],
    "interviewQuestions": [
      "Why does Predicate Pushdown speed up SQL queries?",
      "When can a Hash Join NOT be used?",
      "What happens if a Hash Join exceeds work_mem?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "dbms-mod-7-core",
    "subject": "dbms",
    "topicId": "dbms-mod-7",
    "topic": "Functional Dependencies & Normalization (1NF–BCNF)",
    "section": "DBMS Module 7",
    "title": "Functional Dependencies & Normalization (1NF–BCNF)",
    "content": "Normalization uses functional dependencies (`X -> Y`) to split poorly structured tables into smaller tables free of insertion, update, and deletion anomalies. Each normal form (1NF, 2NF, 3NF, BCNF) eliminates a stricter class of redundant dependency.\n\nKey Points:\n• 1NF requires atomic column values; 2NF removes partial dependencies on composite candidate keys; 3NF removes transitive dependencies between non-key columns.\n• BCNF requires that for every non-trivial FD `X -> Y`, `X` must be a superkey.\n• A lossless-join decomposition ensures `(R1 ∩ R2)` is a superkey of `R1` or `R2` so re-joining never creates spurious rows.",
    "keyConcepts": [
      "normalization",
      "1nf",
      "2nf",
      "3nf",
      "bcnf",
      "functional dependency",
      "partial dependency",
      "transitive dependency",
      "lossless join"
    ],
    "interviewQuestions": [],
    "sourceId": "silberschatz-dbsc-7e"
  },
  {
    "id": "dbms-mod-7-compare",
    "subject": "dbms",
    "topicId": "dbms-mod-7",
    "topic": "Functional Dependencies & Normalization (1NF–BCNF)",
    "section": "DBMS Module 7 · Trade-offs",
    "title": "3NF vs BCNF & Lossless Join vs Dependency Preservation",
    "content": "Every relation in BCNF is also in 3NF, but 3NF relaxes BCNF when `Y` in `X -> Y` is a prime attribute (part of a candidate key). Every schema has a lossless, dependency-preserving 3NF decomposition, whereas reaching BCNF always stays lossless-join but can occasionally break dependency preservation across split tables.",
    "keyConcepts": [
      "3nf vs bcnf",
      "dependency preservation",
      "lossless join decomposition",
      "4nf",
      "multivalued dependency"
    ],
    "interviewQuestions": [],
    "sourceId": "silberschatz-dbsc-7e"
  },
  {
    "id": "dbms-mod-7-qa",
    "subject": "dbms",
    "topicId": "dbms-mod-7",
    "topic": "Functional Dependencies & Normalization (1NF–BCNF)",
    "section": "DBMS Module 7 · Interview Q&A",
    "title": "Functional Dependencies & Normalization — High-Yield Interview Q&A",
    "content": "Q: What is the exact difference between 3NF and BCNF?\nA: 3NF forbids non-key transitive dependencies except when the right-hand side is a prime attribute; BCNF removes that exception so every non-trivial determinant MUST be a superkey.\n\nQ: How do you test if decomposing `R` into `R1` and `R2` is lossless?\nA: Check whether `R1 ∩ R2` is a superkey of `R1` or a superkey of `R2`.\n\nQ: Why might a team stop at 3NF instead of forcing BCNF?\nA: Because 3NF always preserves all functional dependencies on single tables without requiring multi-table joins/triggers to validate writes.",
    "keyConcepts": [
      "difference between 3nf and bcnf",
      "lossless join test",
      "why stop at 3nf"
    ],
    "interviewQuestions": [
      "What is the exact difference between 3NF and BCNF?",
      "How do you test if a decomposition is lossless?",
      "Why might a team stop at 3NF instead of BCNF?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "dbms-mod-8-core",
    "subject": "dbms",
    "topicId": "dbms-mod-8",
    "topic": "Denormalization & Schema Design Trade-offs",
    "section": "DBMS Module 8",
    "title": "Denormalization & Schema Design Trade-offs",
    "content": "Denormalization intentionally duplicates select data (such as precomputed counts or flattened analytics dimensions) in read-heavy systems to avoid expensive multi-table joins. Production schema design balances read latency against write amplification, hot-row lock contention, and data consistency.\n\nKey Points:\n• Star schemas flatten OLAP dimensions around a central fact table for fast BI queries; snowflake schemas normalize dimensions to save space.\n• Soft deletes (`deleted_at`) preserve audit history, paired with partial unique indexes (`WHERE deleted_at IS NULL`) so deleted values can be reused.\n• Vertical partitioning separates wide cold BLOB/text columns from hot rows to keep buffer-pool cache density high.",
    "keyConcepts": [
      "denormalization",
      "star schema",
      "snowflake schema",
      "soft delete",
      "vertical partitioning",
      "table partitioning",
      "jsonb",
      "eav anti-pattern"
    ],
    "interviewQuestions": [],
    "sourceId": "kleppmann-ddia"
  },
  {
    "id": "dbms-mod-8-compare",
    "subject": "dbms",
    "topicId": "dbms-mod-8",
    "topic": "Denormalization & Schema Design Trade-offs",
    "section": "DBMS Module 8 · Trade-offs",
    "title": "Normalized OLTP vs Denormalized Read Models & Star vs Snowflake",
    "content": "Normalized OLTP schemas keep writes atomic and consistent at the cost of runtime joins on reads, while denormalized fields/materialized views serve single-lookup reads at the cost of extra write sync. In data warehouses, Star schemas favor fewer joins via flat dimensions, whereas Snowflake schemas normalize dimensions to eliminate repetition.",
    "keyConcepts": [
      "oltp vs olap",
      "star vs snowflake",
      "sharded counters",
      "multi-tenant schema",
      "numeric vs float"
    ],
    "interviewQuestions": [],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "dbms-mod-8-qa",
    "subject": "dbms",
    "topicId": "dbms-mod-8",
    "topic": "Denormalization & Schema Design Trade-offs",
    "section": "DBMS Module 8 · Interview Q&A",
    "title": "Denormalization & Schema Design — High-Yield Interview Q&A",
    "content": "Q: Why does a viral `like_count` column bottleneck writes, and how do you scale it?\nA: Every `UPDATE` locks the same single row; split the counter across K bucket rows summed on read or buffer increments asynchronously.\n\nQ: How do you combine Soft Deletes with `UNIQUE(email)`?\nA: Create a partial unique index `CREATE UNIQUE INDEX ... ON users(email) WHERE deleted_at IS NULL`.\n\nQ: Why use `NUMERIC` or integer cents instead of `FLOAT` for money?\nA: Binary floats introduce base-2 rounding inaccuracies (like `0.1 + 0.2 != 0.3`), whereas `NUMERIC` and integers keep financial math exact.",
    "keyConcepts": [
      "hot counter lock contention",
      "soft delete unique constraint",
      "numeric vs float currency"
    ],
    "interviewQuestions": [
      "How do you scale a hot denormalized counter row?",
      "How do you combine Soft Deletes with UNIQUE constraints?",
      "Why avoid FLOAT for currency columns?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "dbms-mod-9-core",
    "subject": "dbms",
    "topicId": "dbms-mod-9",
    "topic": "Storage Engines & B/B+ Tree Indexing",
    "section": "DBMS Module 9",
    "title": "Storage Engines & B/B+ Tree Indexing",
    "content": "Database indexes act like sorted lookup directories built on balanced B+ Trees so queries find matching rows in O(log N) page reads instead of scanning millions of rows. Understanding how B+ tree nodes, clustered vs secondary indexes, and composite column ordering work is essential for database performance.\n\nKey Points:\n• B+ Trees keep only routing keys in internal nodes (high fanout, tree height ~3–4) and link all leaf pages sequentially for fast range scans.\n• A table has at most one Clustered Index (InnoDB stores full rows in the PK B+ tree); secondary indexes store the PK and require a second lookup unless covered.\n• Composite indexes `(a, b, c)` follow the leftmost prefix rule: put equality columns before range columns.",
    "keyConcepts": [
      "b+ tree",
      "b-tree",
      "clustered index",
      "non-clustered index",
      "covering index",
      "composite index",
      "leftmost prefix",
      "brin"
    ],
    "interviewQuestions": [],
    "sourceId": "mysql-innodb-docs"
  },
  {
    "id": "dbms-mod-9-compare",
    "subject": "dbms",
    "topicId": "dbms-mod-9",
    "topic": "Storage Engines & B/B+ Tree Indexing",
    "section": "DBMS Module 9 · Trade-offs",
    "title": "B-Tree vs B+ Tree, Clustered vs Secondary & Hash vs B+ Tree Indexes",
    "content": "B+ Trees outperform B-Trees for databases because omitting row data from internal nodes maximizes fanout per disk page and doubly-linked leaves make range scans sequential. Hash indexes offer O(1) equality lookups but cannot handle range queries or `ORDER BY`, whereas B+ Trees handle both equality and ordered ranges cleanly.",
    "keyConcepts": [
      "b-tree vs b+ tree",
      "clustered vs non-clustered",
      "hash index vs b+ tree",
      "postgresql heap vs innodb clustered"
    ],
    "interviewQuestions": [],
    "sourceId": "silberschatz-dbsc-7e"
  },
  {
    "id": "dbms-mod-9-qa",
    "subject": "dbms",
    "topicId": "dbms-mod-9",
    "topic": "Storage Engines & B/B+ Tree Indexing",
    "section": "DBMS Module 9 · Interview Q&A",
    "title": "Storage Engines & B/B+ Tree Indexing — High-Yield Interview Q&A",
    "content": "Q: Why do databases prefer B+ Trees over classic B-Trees?\nA: Internal nodes store only routing keys (increasing fanout and shrinking tree height), and linked leaves let range queries stream sequentially without re-traversing the tree.\n\nQ: For `WHERE status = 'OPEN' AND created_at >= '2026-01-01'`, should the composite index be `(status, created_at)` or `(created_at, status)`?\nA: `(status, created_at)`—put equality filters before range filters so matching timestamps sit contiguously inside the `'OPEN'` slice.\n\nQ: Why does a Secondary Index lookup in InnoDB do two tree lookups unless covered?\nA: InnoDB secondary index leaves store the Primary Key value, requiring a second lookup in the clustered PK B+ tree to fetch non-indexed columns.",
    "keyConcepts": [
      "why b+ tree over b-tree",
      "composite index column order",
      "innodb secondary index double lookup"
    ],
    "interviewQuestions": [
      "Why do databases use B+ Trees instead of B-Trees?",
      "How do you order columns in a composite index?",
      "Why can InnoDB secondary index lookups take two tree searches?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "dbms-mod-10-core",
    "subject": "dbms",
    "topicId": "dbms-mod-10",
    "topic": "Query Optimization & Execution Plans",
    "section": "DBMS Module 10",
    "title": "Query Optimization & Execution Plans",
    "content": "Query optimization inspects how the database actually executes SQL (`EXPLAIN ANALYZE`) to eliminate full-table scans, stale statistics, and excessive round-trips. Writing SARGable predicates and matching indexes to `WHERE` + `ORDER BY` patterns turns multi-second queries into millisecond lookups.\n\nKey Points:\n• `EXPLAIN` estimates costs; `EXPLAIN ANALYZE` executes the query and exposes real timings, buffer hits/reads, and row-count misestimates.\n• Keep indexed columns unwrapped (`created_at >= '2026-01-01'`, not `YEAR(created_at) = 2026`) so predicates remain SARGable.\n• Always index Foreign Key columns on child tables and fix N+1 ORM loops with `JOIN`s or batched `IN (...)` queries.",
    "keyConcepts": [
      "explain analyze",
      "seq scan",
      "index scan",
      "index-only scan",
      "bitmap heap scan",
      "sargable",
      "n+1 problem",
      "analyze statistics"
    ],
    "interviewQuestions": [],
    "sourceId": "postgresql-docs"
  },
  {
    "id": "dbms-mod-10-compare",
    "subject": "dbms",
    "topicId": "dbms-mod-10",
    "topic": "Query Optimization & Execution Plans",
    "section": "DBMS Module 10 · Trade-offs",
    "title": "Seq Scan vs Index Scan vs Bitmap Heap Scan vs Index-Only Scan",
    "content": "Index-Only Scan is fastest because it avoids reading heap pages when the Visibility Map confirms all-visible pages. Index Scan excels for high-selectivity lookups, Bitmap Heap Scan sorts matched page IDs to avoid redundant random heap I/O on medium-selectivity queries, and Seq Scan wins when reading a large percentage of the table.",
    "keyConcepts": [
      "seq scan vs index scan",
      "bitmap heap scan",
      "index-only scan",
      "expression index",
      "parameter sniffing"
    ],
    "interviewQuestions": [],
    "sourceId": "postgresql-docs"
  },
  {
    "id": "dbms-mod-10-qa",
    "subject": "dbms",
    "topicId": "dbms-mod-10",
    "topic": "Query Optimization & Execution Plans",
    "section": "DBMS Module 10 · Interview Q&A",
    "title": "Query Optimization & Execution Plans — High-Yield Interview Q&A",
    "content": "Q: Why does `WHERE LOWER(email) = 'a@b.com'` ignore a regular index on `email`, and how do you fix it?\nA: Wrapping `email` in `LOWER()` makes it non-SARGable; create an expression index `ON users (LOWER(email))` or use `citext`.\n\nQ: What causes `EXPLAIN ANALYZE` to pick a terrible Nested Loop plan?\nA: Stale statistics (`ANALYZE`) or correlated columns mislead cardinality estimates (`estimated=5, actual=200000`).\n\nQ: Why is `SELECT COUNT(*) FROM huge_table` slow in PostgreSQL?\nA: MVCC requires checking row visibility per transaction snapshot (unless covered by an all-visible Index-Only Scan); use `pg_class.reltuples` for fast estimates.",
    "keyConcepts": [
      "non-sargable function index",
      "stale statistics explain analyze",
      "slow count(*) mvcc"
    ],
    "interviewQuestions": [
      "Why does wrapping an indexed column in a function skip the index?",
      "What causes bad query plans in EXPLAIN ANALYZE?",
      "Why is COUNT(*) slow on huge MVCC tables?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "dbms-mod-11-core",
    "subject": "dbms",
    "topicId": "dbms-mod-11",
    "topic": "Transactions, ACID & Write-Ahead Logging (WAL)",
    "section": "DBMS Module 11",
    "title": "Transactions, ACID & Write-Ahead Logging (WAL)",
    "content": "A database transaction groups multiple reads and writes into a single reliable unit governed by ACID guarantees (Atomicity, Consistency, Isolation, Durability). Write-Ahead Logging (WAL) makes transactions both crash-safe and fast by flushing sequential log records before modifying scattered data pages.\n\nKey Points:\n• Atomicity (all-or-nothing) uses Undo logs on abort/crash; Durability survives crashes using Redo logs synced via WAL.\n• Appending sequential WAL entries at `COMMIT` (plus Group Commit) is orders of magnitude faster than random data-page flushes.\n• Checkpoints and ARIES Steal/No-Force recovery (Analysis -> Redo -> Undo) bound crash-recovery time.",
    "keyConcepts": [
      "acid",
      "atomicity",
      "consistency",
      "isolation",
      "durability",
      "wal",
      "write-ahead logging",
      "checkpoint",
      "aries"
    ],
    "interviewQuestions": [],
    "sourceId": "ramakrishnan-dbms-3e"
  },
  {
    "id": "dbms-mod-11-compare",
    "subject": "dbms",
    "topicId": "dbms-mod-11",
    "topic": "Transactions, ACID & Write-Ahead Logging (WAL)",
    "section": "DBMS Module 11 · Trade-offs",
    "title": "Undo vs Redo Logs & Steal/No-Force vs No-Steal/Force",
    "content": "Undo logs roll back uncommitted changes (ensuring Atomicity when Steal evicts dirty pages early), while Redo logs replay committed updates missing from data files after a crash (ensuring Durability under No-Force). Real engines choose Steal/No-Force for maximum runtime speed and let ARIES handle crash recovery.",
    "keyConcepts": [
      "undo vs redo",
      "steal no-force",
      "group commit",
      "torn pages",
      "full_page_writes",
      "savepoint"
    ],
    "interviewQuestions": [],
    "sourceId": "ramakrishnan-dbms-3e"
  },
  {
    "id": "dbms-mod-11-qa",
    "subject": "dbms",
    "topicId": "dbms-mod-11",
    "topic": "Transactions, ACID & Write-Ahead Logging (WAL)",
    "section": "DBMS Module 11 · Interview Q&A",
    "title": "Transactions, ACID & Write-Ahead Logging — High-Yield Interview Q&A",
    "content": "Q: How does Write-Ahead Logging (WAL) guarantee Durability without killing commit speed?\nA: On `COMMIT`, the DB `fsync`s only a tiny sequential log append (often batched via Group Commit) rather than flushing scattered 8–16 KB data pages.\n\nQ: What are the three phases of ARIES recovery?\nA: Analysis (identify dirty pages and active loser transactions), Redo (repeat history forward), and Undo (roll back uncommitted losers using CLRs).\n\nQ: Why does 'idle in transaction' hurt PostgreSQL?\nA: Long-running open transactions hold locks and pin the MVCC snapshot horizon, preventing `VACUUM` from reclaiming dead tuples.",
    "keyConcepts": [
      "how wal guarantees durability",
      "aries three phases",
      "idle in transaction bloat"
    ],
    "interviewQuestions": [
      "How does WAL guarantee Durability without hurting commit latency?",
      "Explain the three phases of ARIES crash recovery.",
      "Why are long idle-in-transaction sessions dangerous?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "dbms-mod-12-core",
    "subject": "dbms",
    "topicId": "dbms-mod-12",
    "topic": "Isolation Levels & Concurrency Anomalies",
    "section": "DBMS Module 12",
    "title": "Isolation Levels & Concurrency Anomalies",
    "content": "Transaction isolation levels control how concurrent transactions see each other's changes, trading concurrency throughput against anomalies like Dirty Reads, Lost Updates, Phantoms, and Write Skew. Choosing the right level prevents subtle race conditions in financial balances, inventory checks, and booking systems.\n\nKey Points:\n• Read Committed (PostgreSQL default) prevents dirty reads/writes; Repeatable Read freezes a consistent snapshot per transaction.\n• Snapshot Isolation prevents non-repeatable and phantom reads, yet still allows Write Skew when two transactions read an invariant and update disjoint rows.\n• True Serializable (via PostgreSQL SSI or 2PL) prevents every anomaly; clients should retry `40001` serialization failures.",
    "keyConcepts": [
      "isolation levels",
      "dirty read",
      "non-repeatable read",
      "phantom read",
      "lost update",
      "write skew",
      "snapshot isolation",
      "serializable",
      "ssi"
    ],
    "interviewQuestions": [],
    "sourceId": "kleppmann-ddia"
  },
  {
    "id": "dbms-mod-12-compare",
    "subject": "dbms",
    "topicId": "dbms-mod-12",
    "topic": "Isolation Levels & Concurrency Anomalies",
    "section": "DBMS Module 12 · Trade-offs",
    "title": "Read Committed vs Repeatable Read (Snapshot) vs Serializable (SSI)",
    "content": "Read Committed takes a fresh snapshot per SQL statement (fast, zero serialization retries, but allows read skew and non-repeatable reads). Repeatable Read uses one snapshot for the whole transaction and aborts conflicting same-row writes, whereas Serializable (SSI) also detects cross-row rw-antidependency cycles to stop Write Skew.",
    "keyConcepts": [
      "read committed vs repeatable read",
      "snapshot isolation vs serializable",
      "write skew vs lost update",
      "next-key locks"
    ],
    "interviewQuestions": [],
    "sourceId": "postgresql-docs"
  },
  {
    "id": "dbms-mod-12-qa",
    "subject": "dbms",
    "topicId": "dbms-mod-12",
    "topic": "Isolation Levels & Concurrency Anomalies",
    "section": "DBMS Module 12 · Interview Q&A",
    "title": "Isolation Levels & Concurrency Anomalies — High-Yield Interview Q&A",
    "content": "Q: What is the difference between a Non-Repeatable Read and a Phantom Read?\nA: Non-repeatable read happens when an existing row changes between two reads; a phantom read happens when newly inserted/deleted rows match a repeated range `WHERE` query.\n\nQ: What is Write Skew, and does Snapshot Isolation prevent it?\nA: Write skew happens when two transactions read the same snapshot invariant (e.g., 2 doctors on call) and update *disjoint* rows, breaking the invariant. Snapshot Isolation does NOT prevent write skew—use `SERIALIZABLE` (SSI) or explicit `FOR UPDATE` locking.\n\nQ: Why does PostgreSQL `READ UNCOMMITTED` never show dirty reads?\nA: PostgreSQL maps `READ UNCOMMITTED` internally to `READ COMMITTED`.",
    "keyConcepts": [
      "non-repeatable vs phantom read",
      "write skew snapshot isolation",
      "postgresql read uncommitted"
    ],
    "interviewQuestions": [
      "Differentiate between Non-Repeatable Read and Phantom Read.",
      "What is Write Skew and how do you prevent it?",
      "How does PostgreSQL handle READ UNCOMMITTED?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "dbms-mod-13-core",
    "subject": "dbms",
    "topicId": "dbms-mod-13",
    "topic": "Concurrency Control: Locking (2PL) & MVCC",
    "section": "DBMS Module 13",
    "title": "Concurrency Control: Locking (2PL) & MVCC",
    "content": "Databases coordinate concurrent reads and writes using either Lock-Based Protocols (Two-Phase Locking) or Multi-Version Concurrency Control (MVCC). While Strict 2PL blocks conflicting readers and writers with shared/exclusive locks, MVCC lets readers inspect consistent historical snapshots without blocking writers.\n\nKey Points:\n• Strict 2PL holds exclusive (X) locks until commit/rollback, ensuring conflict serializability and avoiding cascading aborts.\n• Under MVCC, readers never block writers and writers never block readers; PostgreSQL uses `VACUUM` to reclaim dead tuple versions.\n• Prevent deadlocks via canonical lock ordering, and pick Optimistic (version CAS) vs Pessimistic (`FOR UPDATE` / `SKIP LOCKED`) based on contention.",
    "keyConcepts": [
      "2pl",
      "strict 2pl",
      "mvcc",
      "deadlock",
      "for update",
      "skip locked",
      "optimistic locking",
      "pessimistic locking",
      "vacuum"
    ],
    "interviewQuestions": [],
    "sourceId": "postgresql-docs"
  },
  {
    "id": "dbms-mod-13-compare",
    "subject": "dbms",
    "topicId": "dbms-mod-13",
    "topic": "Concurrency Control: Locking (2PL) & MVCC",
    "section": "DBMS Module 13 · Trade-offs",
    "title": "2PL vs MVCC, Optimistic vs Pessimistic & PostgreSQL vs InnoDB MVCC",
    "content": "Optimistic concurrency control (`WHERE version = v`) avoids holding DB locks during low contention, whereas Pessimistic locking (`SELECT ... FOR UPDATE`) prevents retry storms under high contention. Physically, PostgreSQL writes new heap versions (fast rollback, needs `VACUUM` and HOT updates), while MySQL InnoDB mutates in-place and stores old snapshots in an Undo Log.",
    "keyConcepts": [
      "optimistic vs pessimistic locking",
      "postgresql mvcc vs innodb mvcc",
      "hot update",
      "wait-die vs wound-wait",
      "intention locks"
    ],
    "interviewQuestions": [],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "dbms-mod-13-qa",
    "subject": "dbms",
    "topicId": "dbms-mod-13",
    "topic": "Concurrency Control: Locking (2PL) & MVCC",
    "section": "DBMS Module 13 · Interview Q&A",
    "title": "Concurrency Control: Locking & MVCC — High-Yield Interview Q&A",
    "content": "Q: How do you prevent deadlocks when transferring money between two accounts?\nA: Acquire row locks (`FOR UPDATE`) in a canonical order, such as locking `MIN(a, b)` before `MAX(a, b)`, breaking circular wait.\n\nQ: What does `SELECT ... FOR UPDATE SKIP LOCKED` solve?\nA: It lets concurrent job workers claim available queued rows immediately while skipping rows already locked by sibling workers.\n\nQ: Why does PostgreSQL need autovacuum while InnoDB does not?\nA: PostgreSQL stores old MVCC tuple versions in the main table heap (`xmin`/`xmax`), whereas InnoDB keeps old versions in a separate undo log.",
    "keyConcepts": [
      "prevent deadlock canonical lock order",
      "skip locked job queue",
      "why postgresql needs vacuum"
    ],
    "interviewQuestions": [
      "How do you prevent deadlocks in multi-row transfers?",
      "What is SELECT ... FOR UPDATE SKIP LOCKED used for?",
      "Why does PostgreSQL need VACUUM for MVCC?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "dbms-mod-14-core",
    "subject": "dbms",
    "topicId": "dbms-mod-14",
    "topic": "Replication, Sharding & Distributed Consistency",
    "section": "DBMS Module 14",
    "title": "Replication, Sharding & Distributed Consistency",
    "content": "To scale beyond one database machine, systems use Replication (copying data to multiple nodes for read scaling and high availability) and Sharding (splitting partitions across nodes for write and storage scaling). Distributed databases must explicitly balance replication lag, hot partitions, and the CAP/PACELC consistency-vs-latency trade-offs.\n\nKey Points:\n• Asynchronous read replicas scale reads, but replication lag requires routing critical post-write reads to the primary for read-your-writes consistency.\n• Consistent hashing minimizes key movement when adding/removing shards; co-locate related tables by `tenant_id`/`user_id` to avoid cross-shard joins.\n• Distributed workflows prefer Sagas + Transactional Outbox over blocking Two-Phase Commit (2PC).",
    "keyConcepts": [
      "replication",
      "sharding",
      "consistent hashing",
      "replication lag",
      "cap theorem",
      "pacelc",
      "quorum",
      "2pc vs saga",
      "transactional outbox"
    ],
    "interviewQuestions": [],
    "sourceId": "kleppmann-ddia"
  },
  {
    "id": "dbms-mod-14-compare",
    "subject": "dbms",
    "topicId": "dbms-mod-14",
    "topic": "Replication, Sharding & Distributed Consistency",
    "section": "DBMS Module 14 · Trade-offs",
    "title": "Replication vs Sharding, Range vs Hash Sharding & 2PC vs Saga",
    "content": "Range sharding keeps adjacent keys together for fast range queries but risks write hotspots on increasing timestamps, while Hash sharding distributes writes uniformly at the cost of scatter-gather range queries. Two-Phase Commit (2PC) enforces atomic distributed commits but blocks locks if the coordinator crashes, whereas Sagas stay non-blocking via local ACID transactions and compensating actions.",
    "keyConcepts": [
      "replication vs sharding",
      "range vs hash sharding",
      "2pc vs saga",
      "split-brain fencing tokens",
      "global vs local secondary index"
    ],
    "interviewQuestions": [],
    "sourceId": "kleppmann-ddia"
  },
  {
    "id": "dbms-mod-14-qa",
    "subject": "dbms",
    "topicId": "dbms-mod-14",
    "topic": "Replication, Sharding & Distributed Consistency",
    "section": "DBMS Module 14 · Interview Q&A",
    "title": "Replication, Sharding & Distributed Consistency — High-Yield Interview Q&A",
    "content": "Q: How do you fix stale reads right after a user updates their profile when using async read replicas?\nA: Guarantee read-your-writes by routing the user's own post-write reads (or reads tracking WAL LSN) to the primary leader.\n\nQ: In leaderless replication with `N` replicas, how do `W` and `R` guarantee reading the latest write?\nA: Choose quorums such that `W + R > N` so read and write replica sets overlap.\n\nQ: How does the Transactional Outbox Pattern prevent Dual-Write bugs between PostgreSQL and Kafka?\nA: Persist both the domain update and an `outbox` event row inside one local ACID DB transaction, then stream the outbox reliably via CDC/Debezium.",
    "keyConcepts": [
      "read your writes replication lag",
      "quorum w + r > n",
      "transactional outbox dual write"
    ],
    "interviewQuestions": [
      "How do you handle read-your-writes with async read replicas?",
      "Explain the W + R > N quorum rule.",
      "How does the Transactional Outbox Pattern fix Dual-Write bugs?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "dbms-mod-15-core",
    "subject": "dbms",
    "topicId": "dbms-mod-15",
    "topic": "NoSQL, Caching & Polyglot Persistence",
    "section": "DBMS Module 15",
    "title": "NoSQL, Caching & Polyglot Persistence",
    "content": "Modern backend architectures pair relational SQL databases with specialized NoSQL stores and in-memory caches (Polyglot Persistence) so each workload uses the fastest storage engine. Matching workloads across B+ trees, LSM-trees, Redis caches, document stores, and graph databases prevents scaling bottlenecks.\n\nKey Points:\n• Use SQL for ACID invariants and M:N joins; Redis (key-value) for sub-ms caching/rate limits; Document/Wide-Column stores for flexible/write-heavy ingestion; Graph DBs for multi-hop traversals.\n• LSM-Trees batch writes in MemTables and flush sequential SSTables (great for heavy writes, using Bloom Filters to speed reads), whereas B+ Trees update pages in place.\n• Cache-Aside checks cache first, loads from DB on miss, and invalidates (`DEL`) on updates while guarding against cache stampedes.",
    "keyConcepts": [
      "nosql",
      "polyglot persistence",
      "lsm-tree",
      "sstable",
      "bloom filter",
      "cache-aside",
      "cache stampede",
      "redis",
      "cassandra"
    ],
    "interviewQuestions": [],
    "sourceId": "kleppmann-ddia"
  },
  {
    "id": "dbms-mod-15-compare",
    "subject": "dbms",
    "topicId": "dbms-mod-15",
    "topic": "NoSQL, Caching & Polyglot Persistence",
    "section": "DBMS Module 15 · Trade-offs",
    "title": "B+ Tree vs LSM-Tree & Write-Through vs Write-Back Caching",
    "content": "LSM-Trees convert random writes into sequential MemTable/SSTable flushes for superior write throughput at the cost of background compaction and multi-SSTable reads (mitigated by Bloom Filters), whereas B+ Trees offer predictable point/range read latency. Write-Through keeps cache and DB strongly consistent on every write, while Write-Back buffers writes in cache for speed at the risk of losing un-flushed data on crash.",
    "keyConcepts": [
      "b+ tree vs lsm-tree",
      "write-through vs write-back",
      "tombstones",
      "cache penetration vs cache stampede"
    ],
    "interviewQuestions": [],
    "sourceId": "kleppmann-ddia"
  },
  {
    "id": "dbms-mod-15-qa",
    "subject": "dbms",
    "topicId": "dbms-mod-15",
    "topic": "NoSQL, Caching & Polyglot Persistence",
    "section": "DBMS Module 15 · Interview Q&A",
    "title": "NoSQL, Caching & Polyglot Persistence — High-Yield Interview Q&A",
    "content": "Q: Why are LSM-Trees faster for write-heavy workloads than B+ Trees?\nA: LSM-Trees buffer mutations in RAM (MemTable + sequential WAL) and flush sorted SSTables sequentially, avoiding random B+ tree leaf-page I/O.\n\nQ: How do you prevent a Cache Stampede when a viral key expires?\nA: Coalesce concurrent cache misses per key using singleflight/mutex locking, add TTL jitter, or serve stale-while-revalidate.\n\nQ: Why is 'Update DB, then DELETE cache key' safer than 'Update DB, then SET cache'?\nA: Deleting avoids out-of-order concurrent `SET` writes leaving stale data in Redis; the next read cleanly reloads the committed value.",
    "keyConcepts": [
      "lsm-tree vs b+ tree writes",
      "cache stampede singleflight",
      "delete vs set cache invalidation"
    ],
    "interviewQuestions": [
      "Why are LSM-Trees faster for write-heavy workloads than B+ Trees?",
      "How do you prevent a Cache Stampede?",
      "Why invalidate cache keys with DELETE instead of SET on DB updates?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "cn-mod-1-core",
    "subject": "cn",
    "topicId": "cn-mod-1",
    "topic": "Network Foundations, Switching & Latency",
    "section": "CN Module 1",
    "title": "Network Foundations, Switching & Latency",
    "content": "Computer networks move data across shared links by breaking messages into packets so many users can share bandwidth dynamically instead of reserving idle phone-style circuits. End-to-end delay depends on processing, router queuing, transmission time (`L/R`), and physical propagation time (`d/s`), while throughput is capped by the slowest bottleneck link.\n\nKey Points:\n• Packet switching uses statistical multiplexing for high utilization and burst resilience, unlike dedicated circuit switching.\n• Transmission delay (`L/R`) depends on packet size and link rate; propagation delay (`d/s`) depends only on distance and signal speed.\n• Oversized router buffers cause bufferbloat, spiking interactive latency even when bandwidth looks high.",
    "keyConcepts": [
      "packet switching",
      "circuit switching",
      "transmission delay",
      "propagation delay",
      "queuing delay",
      "throughput",
      "rtt",
      "bandwidth-delay product",
      "bufferbloat"
    ],
    "interviewQuestions": [],
    "sourceId": "kurose-ross-8e"
  },
  {
    "id": "cn-mod-1-compare",
    "subject": "cn",
    "topicId": "cn-mod-1",
    "topic": "Network Foundations, Switching & Latency",
    "section": "CN Module 1 · Trade-offs",
    "title": "Packet Switching vs Circuit Switching & Bandwidth vs Throughput",
    "content": "Circuit switching guarantees steady, predictable bandwidth by reserving an exclusive path per call even during silence, whereas packet switching shares links statistically across bursty traffic at the risk of queuing delay and tail drops. Bandwidth is a link's theoretical bitrate ceiling, while Throughput is the actual end-to-end delivery rate capped by the bottleneck link, loss, and RTT.",
    "keyConcepts": [
      "packet switching vs circuit switching",
      "bandwidth vs throughput",
      "transmission vs propagation delay",
      "jitter"
    ],
    "interviewQuestions": [],
    "sourceId": "kurose-ross-8e"
  },
  {
    "id": "cn-mod-1-qa",
    "subject": "cn",
    "topicId": "cn-mod-1",
    "topic": "Network Foundations, Switching & Latency",
    "section": "CN Module 1 · Interview Q&A",
    "title": "Network Foundations & Latency — High-Yield Interview Q&A",
    "content": "Q: Why doesn't upgrading from 100 Mbps to 10 Gbps speed up a tiny cross-ocean API ping?\nA: Small payloads have negligible transmission delay (`L/R`), so latency is dominated by physical propagation delay (`d/s`) and handshake RTTs.\n\nQ: What is Bandwidth-Delay Product (BDP), and why does it matter?\nA: `BDP = Bandwidth * RTT` is the bytes needed in flight to keep a network pipe full—if TCP's window is smaller than BDP, the link sits idle waiting for ACKs.\n\nQ: What is Bufferbloat?\nA: Excessively deep router queues delay packet drops for hundreds of milliseconds, inflating latency before loss-based TCP slows down.",
    "keyConcepts": [
      "why bandwidth doesn't help small ping",
      "bandwidth-delay product",
      "bufferbloat"
    ],
    "interviewQuestions": [
      "Why doesn't higher bandwidth speed up small cross-ocean pings?",
      "What is Bandwidth-Delay Product?",
      "What causes Bufferbloat?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "cn-mod-2-core",
    "subject": "cn",
    "topicId": "cn-mod-2",
    "topic": "OSI 7-Layer & TCP/IP 4-Layer Models",
    "section": "CN Module 2",
    "title": "OSI 7-Layer & TCP/IP 4-Layer Models",
    "content": "Layered network models divide communication into clean, independent responsibilities so web apps can run unchanged over Wi-Fi, fiber, or 5G. The OSI model defines 7 conceptual layers while the practical TCP/IP suite uses 4 layers, wrapping and unwrapping headers at each boundary.\n\nKey Points:\n• PDUs down the stack: Application (Message) -> Transport (Segment/Datagram) -> Network (Packet) -> Data Link (Frame) -> Physical (Bits).\n• Layer-2 switches forward frames by MAC address within a subnet; Layer-3 routers forward IP packets across subnets.\n• In the Internet hourglass model, IP acts as the thin Layer-3 waist connecting diverse link hardware to upper protocols.",
    "keyConcepts": [
      "osi model",
      "tcp/ip model",
      "encapsulation",
      "pdu",
      "segment",
      "packet",
      "frame",
      "l2 switch vs l3 router",
      "end-to-end principle"
    ],
    "interviewQuestions": [],
    "sourceId": "tanenbaum-cn-6e"
  },
  {
    "id": "cn-mod-2-compare",
    "subject": "cn",
    "topicId": "cn-mod-2",
    "topic": "OSI 7-Layer & TCP/IP 4-Layer Models",
    "section": "CN Module 2 · Trade-offs",
    "title": "OSI 7-Layer vs TCP/IP 4-Layer & L4 vs L7 Load Balancers",
    "content": "The OSI model separates Session and Presentation into distinct layers (7 total), whereas TCP/IP folds Layers 5–7 into a single Application Layer (4 layers total). At infrastructure boundaries, L4 load balancers route fast on IP/port tuples without decrypting payloads, while L7 proxies terminate TCP+TLS to inspect HTTP paths, headers, and cookies.",
    "keyConcepts": [
      "osi vs tcp/ip",
      "l4 vs l7 load balancer",
      "hub vs switch vs router",
      "protocol tunneling"
    ],
    "interviewQuestions": [],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "cn-mod-2-qa",
    "subject": "cn",
    "topicId": "cn-mod-2",
    "topic": "OSI 7-Layer & TCP/IP 4-Layer Models",
    "section": "CN Module 2 · Interview Q&A",
    "title": "OSI & TCP/IP Models — High-Yield Interview Q&A",
    "content": "Q: Which addresses change at every router hop vs stay unchanged end-to-end (assuming no NAT)?\nA: Source/Destination IP addresses stay constant end-to-end, whereas Source/Destination L2 MAC addresses are rewritten at every L3 router hop.\n\nQ: What is the End-to-End Principle?\nA: Keep the network core simple and stateless (best-effort IP forwarding) while placing reliability, ordering, and encryption at the endpoints.\n\nQ: Why does an L7 Load Balancer use more CPU than an L4 Load Balancer?\nA: An L7 LB terminates client TCP and TLS sessions to parse HTTP headers/routes, whereas an L4 LB forwards packets using only 5-tuple headers.",
    "keyConcepts": [
      "ip vs mac across router hops",
      "end-to-end principle",
      "l4 vs l7 load balancer cpu"
    ],
    "interviewQuestions": [
      "Which addresses change at each router hop?",
      "Explain the End-to-End Principle.",
      "Why is an L7 Load Balancer heavier than an L4 Load Balancer?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "cn-mod-3-core",
    "subject": "cn",
    "topicId": "cn-mod-3",
    "topic": "Data Link Layer: Framing & Error Detection",
    "section": "CN Module 3",
    "title": "Data Link Layer: Framing & Error Detection",
    "content": "The Data Link Layer packages raw physical bits into distinct frames and verifies that noisy links did not corrupt them in transit. Techniques like bit/byte stuffing mark frame boundaries, while CRC polynomial checks and sliding-window ARQ protocols catch errors and recover lost frames.\n\nKey Points:\n• Bit stuffing inserts a `0` after five consecutive `1`s so payload data never mimics the `01111110` frame delimiter.\n• CRC (used in Ethernet FCS) detects single, double, odd, and burst bit errors far more reliably than simple parity or sum checksums.\n• Go-Back-N retransmits from the lost frame onward, whereas Selective Repeat buffers out-of-order frames and resends only missing ones.",
    "keyConcepts": [
      "framing",
      "bit stuffing",
      "byte stuffing",
      "crc",
      "parity bit",
      "stop-and-wait",
      "go-back-n",
      "selective repeat",
      "fec"
    ],
    "interviewQuestions": [],
    "sourceId": "tanenbaum-cn-6e"
  },
  {
    "id": "cn-mod-3-compare",
    "subject": "cn",
    "topicId": "cn-mod-3",
    "topic": "Data Link Layer: Framing & Error Detection",
    "section": "CN Module 3 · Trade-offs",
    "title": "Go-Back-N vs Selective Repeat & ARQ vs Forward Error Correction",
    "content": "Go-Back-N keeps receiver logic simple by discarding out-of-order frames and resending the entire unacknowledged tail on loss, whereas Selective Repeat buffers valid out-of-order frames to retransmit only the lost frame (up to window `2^(k-1)`). ARQ retransmits on error (best for low-loss wired Ethernet), while FEC embeds redundant recovery bits to fix errors without an extra RTT (ideal for noisy wireless/satellite links).",
    "keyConcepts": [
      "go-back-n vs selective repeat",
      "arq vs fec",
      "crc vs internet checksum",
      "hidden terminal rts cts"
    ],
    "interviewQuestions": [],
    "sourceId": "kurose-ross-8e"
  },
  {
    "id": "cn-mod-3-qa",
    "subject": "cn",
    "topicId": "cn-mod-3",
    "topic": "Data Link Layer: Framing & Error Detection",
    "section": "CN Module 3 · Interview Q&A",
    "title": "Framing & Error Detection — High-Yield Interview Q&A",
    "content": "Q: Why does wired Ethernet detect CRC errors yet perform NO link-layer retransmissions?\nA: Wired links have tiny bit-error rates, so silently dropping rare corrupted frames and letting end-to-end TCP retransmit keeps switches fast and stateless.\n\nQ: What is the maximum window size for Selective Repeat with `k`-bit sequence numbers?\nA: `2^(k-1)` (half the sequence space), preventing wrapped old retransmissions from overlapping new frames.\n\nQ: Why does a single parity bit fail on real links?\nA: Any even number of bit flips in a burst cancels out parity.",
    "keyConcepts": [
      "why ethernet doesn't retransmit",
      "selective repeat window size",
      "parity bit burst failure"
    ],
    "interviewQuestions": [
      "Why does Ethernet drop CRC-bad frames instead of retransmitting at L2?",
      "What is the max window size in Selective Repeat?",
      "Why is single-bit parity insufficient?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "cn-mod-4-core",
    "subject": "cn",
    "topicId": "cn-mod-4",
    "topic": "MAC Addressing, Ethernet, Switches & ARP",
    "section": "CN Module 4",
    "title": "MAC Addressing, Ethernet, Switches & ARP",
    "content": "On a local area network (LAN), devices communicate hop-by-hop using 48-bit hardware MAC addresses learned dynamically by Layer-2 switches. The Address Resolution Protocol (ARP) bridges Layer 3 and Layer 2 by discovering which local MAC address owns a given next-hop IPv4 address.\n\nKey Points:\n• Switches learn `(Source MAC -> Port)` dynamically and give every port its own collision domain (zero collisions in full-duplex).\n• Broadcast frames (`FF:FF:FF:FF:FF:FF`, like ARP Requests) flood the VLAN/subnet and stop at Layer-3 routers.\n• VLANs (802.1Q) split one physical switch into isolated broadcast domains; Spanning Tree Protocol (STP) prevents L2 broadcast storms on redundant switch loops.",
    "keyConcepts": [
      "mac address",
      "arp",
      "ethernet switch",
      "csma/cd",
      "csma/ca",
      "collision domain",
      "broadcast domain",
      "vlan",
      "stp"
    ],
    "interviewQuestions": [],
    "sourceId": "kurose-ross-8e"
  },
  {
    "id": "cn-mod-4-compare",
    "subject": "cn",
    "topicId": "cn-mod-4",
    "topic": "MAC Addressing, Ethernet, Switches & ARP",
    "section": "CN Module 4 · Trade-offs",
    "title": "MAC vs IP Addresses & CSMA/CD (Ethernet) vs CSMA/CA (Wi-Fi)",
    "content": "MAC addresses are flat hardware IDs scoped to a single LAN hop, whereas hierarchical IP addresses enable global prefix-based routing across networks. Classic shared Ethernet used CSMA/CD (listening while transmitting to detect collisions), while Wi-Fi uses CSMA/CA (avoiding collisions via backoff and L2 ACKs because radios cannot hear weak signals while transmitting).",
    "keyConcepts": [
      "mac vs ip address",
      "csma/cd vs csma/ca",
      "arp vs ndp ipv6",
      "arp spoofing",
      "gratuitous arp"
    ],
    "interviewQuestions": [],
    "sourceId": "kurose-ross-8e"
  },
  {
    "id": "cn-mod-4-qa",
    "subject": "cn",
    "topicId": "cn-mod-4",
    "topic": "MAC Addressing, Ethernet, Switches & ARP",
    "section": "CN Module 4 · Interview Q&A",
    "title": "MAC, Switches & ARP — High-Yield Interview Q&A",
    "content": "Q: When sending a packet to an external Internet IP, whose MAC address does your laptop ARP for?\nA: Your Default Gateway router's LAN MAC address—because the destination IP is outside your local subnet.\n\nQ: Why do switch loops cause catastrophic Broadcast Storms without STP?\nA: Unlike IP packets (which have TTL), Ethernet frames have NO TTL field, so broadcasts circulate forever multiplying across redundant links.\n\nQ: How does IPv6 replace ARP?\nA: Using ICMPv6 Neighbor Discovery Protocol (NDP) over targeted solicited-node multicast instead of waking every host with broadcasts.",
    "keyConcepts": [
      "arp default gateway external ip",
      "stp broadcast storm no ttl",
      "ipv6 ndp replaces arp"
    ],
    "interviewQuestions": [
      "Which MAC address do you ARP for when reaching an external server?",
      "Why do L2 switch loops cause broadcast storms?",
      "How does IPv6 replace ARP?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "cn-mod-5-core",
    "subject": "cn",
    "topicId": "cn-mod-5",
    "topic": "Sockets, Ports & Network Address Translation (NAT)",
    "section": "CN Module 5",
    "title": "Sockets, Ports & Network Address Translation (NAT)",
    "content": "Operating systems expose network communication through sockets identified by IP addresses and 16-bit port numbers (`0–65535`). Network Address Translation (NAT/PAT) lets thousands of private LAN devices share a single public IPv4 address by rewriting IP/port tuples at the edge router.\n\nKey Points:\n• A TCP connection is keyed by the 5-tuple `(protocol, src_ip, src_port, dst_ip, dst_port)`, allowing one server port (`443`) to serve millions of clients.\n• PAT translates private `(LAN_IP, port)` to `(Public_IP, mapped_port)` and updates both IP and TCP/UDP checksums.\n• IPv6 expands addresses to 128 bits, removes header checksums, and eliminates NAT necessity.",
    "keyConcepts": [
      "socket",
      "port numbers",
      "5-tuple",
      "nat",
      "pat",
      "ipv6",
      "stun",
      "turn",
      "so_reuseaddr",
      "so_reuseport"
    ],
    "interviewQuestions": [],
    "sourceId": "kurose-ross-8e"
  },
  {
    "id": "cn-mod-5-compare",
    "subject": "cn",
    "topicId": "cn-mod-5",
    "topic": "Sockets, Ports & Network Address Translation (NAT)",
    "section": "CN Module 5 · Trade-offs",
    "title": "IPv4 vs IPv6 Headers & Cone NAT vs Symmetric NAT",
    "content": "IPv6 doubles address size to 128 bits and simplifies forwarding with a fixed 40-byte header (no header checksum, no mid-path router fragmentation). For P2P connections, Cone NAT reuses the same external port across destinations (enabling STUN hole punching), while Symmetric NAT picks a fresh external port per destination and requires a TURN relay.",
    "keyConcepts": [
      "ipv4 vs ipv6",
      "cone vs symmetric nat",
      "so_reuseaddr vs so_reuseport",
      "nat keepalive"
    ],
    "interviewQuestions": [],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "cn-mod-5-qa",
    "subject": "cn",
    "topicId": "cn-mod-5",
    "topic": "Sockets, Ports & Network Address Translation (NAT)",
    "section": "CN Module 5 · Interview Q&A",
    "title": "Sockets, Ports & NAT — High-Yield Interview Q&A",
    "content": "Q: Can one Linux server handle more than 65,535 concurrent incoming connections on port 443?\nA: Yes—inbound connections are keyed by the full 5-tuple including each client's distinct IP and ephemeral port; 65k only limits outbound connections from one IP to one `(dst_ip, dst_port)`.\n\nQ: Why do idle WebSockets or DB connections die silently behind NATs/load balancers?\nA: Stateful NAT/LB tables evict idle flows after 60–300s without notifying endpoints—use periodic heartbeats or TCP keepalives.\n\nQ: What does `SO_REUSEPORT` solve?\nA: It lets multiple worker threads bind the same `(IP, port)` so the kernel load-balances `accept()` across cores.",
    "keyConcepts": [
      "more than 65535 connections port 443",
      "nat idle timeout keepalive",
      "so_reuseport scalability"
    ],
    "interviewQuestions": [
      "Can a server accept >65,535 concurrent connections on port 443?",
      "Why do idle TCP connections silently die behind NAT?",
      "How does SO_REUSEPORT scale multi-core servers?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "cn-mod-6-core",
    "subject": "cn",
    "topicId": "cn-mod-6",
    "topic": "IPv4 Addressing, CIDR & Subnetting",
    "section": "CN Module 6",
    "title": "IPv4 Addressing, CIDR & Subnetting",
    "content": "Classless Inter-Domain Routing (CIDR) divides 32-bit IPv4 addresses into flexible network prefixes (`a.b.c.d/n`) and host bits to eliminate IP waste and shrink global routing tables. Routers match destination IPs against CIDR tables using Longest Prefix Match.\n\nKey Points:\n• A `/n` subnet gives `2^(32-n)` total addresses and `2^(32-n) - 2` usable hosts (excluding network ID and broadcast; `/31` is special on point-to-point links).\n• Longest Prefix Match picks the most specific matching route (`/24` beats `/16` and `/0`).\n• RFC 1918 private blocks: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`; DHCP leases IPs via Discover-Offer-Request-Ack.",
    "keyConcepts": [
      "cidr",
      "subnet mask",
      "subnetting",
      "longest prefix match",
      "rfc 1918",
      "vlsm",
      "dhcp dora",
      "loopback"
    ],
    "interviewQuestions": [],
    "sourceId": "kurose-ross-8e"
  },
  {
    "id": "cn-mod-6-compare",
    "subject": "cn",
    "topicId": "cn-mod-6",
    "topic": "IPv4 Addressing, CIDR & Subnetting",
    "section": "CN Module 6 · Trade-offs",
    "title": "CIDR vs Classful Addressing & /30 vs /31 Router Links",
    "content": "Classful addressing forced rigid `/8`, `/16`, or `/24` blocks that wasted addresses and bloated routing tables, whereas CIDR enables right-sized subnets (VLSM) and prefix aggregation (supernetting). On point-to-point router links, `/31` (RFC 3021) assigns both addresses to the two router ends instead of wasting half of a `/30`.",
    "keyConcepts": [
      "cidr vs classful",
      "vlsm",
      "supernetting",
      "/31 point-to-point",
      "vpc reserved ips"
    ],
    "interviewQuestions": [],
    "sourceId": "kurose-ross-8e"
  },
  {
    "id": "cn-mod-6-qa",
    "subject": "cn",
    "topicId": "cn-mod-6",
    "topic": "IPv4 Addressing, CIDR & Subnetting",
    "section": "CN Module 6 · Interview Q&A",
    "title": "IPv4 Addressing & Subnetting — High-Yield Interview Q&A",
    "content": "Q: What are the Network and Broadcast addresses of `172.16.45.130/25`?\nA: `/25` divides the 4th octet at 128 (`0–127`, `128–255`), so Network is `172.16.45.128` and Broadcast is `172.16.45.255`.\n\nQ: If a router matches `10.20.0.0/16` and `10.20.5.0/24` for `10.20.5.42`, which wins?\nA: `10.20.5.0/24` via Longest Prefix Match.\n\nQ: Why does an AWS `/24` VPC subnet offer 251 usable IPs instead of 254?\nA: Cloud VPCs reserve 5 IPs per subnet (network, VPC router, internal DNS, reserved future, and broadcast).",
    "keyConcepts": [
      "calculate network broadcast /25",
      "longest prefix match example",
      "aws vpc subnet 251 ips"
    ],
    "interviewQuestions": [
      "Find the Network and Broadcast address for 172.16.45.130/25.",
      "How does Longest Prefix Match pick a route?",
      "Why do cloud /24 subnets reserve 5 IPs?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "cn-mod-7-core",
    "subject": "cn",
    "topicId": "cn-mod-7",
    "topic": "IP Forwarding, Fragmentation & ICMP",
    "section": "CN Module 7",
    "title": "IP Forwarding, Fragmentation & ICMP",
    "content": "IP forwards datagrams hop-by-hop using a Time-To-Live (TTL) counter to kill routing loops and relies on ICMP for diagnostics and error signaling. When packets exceed a link's MTU, Path MTU Discovery (PMTUD) helps senders shrink segment sizes instead of suffering slow IP fragmentation.\n\nKey Points:\n• Every router decrements IPv4 `TTL` (and updates header checksum); `TTL = 0` drops the packet and returns `ICMP Time Exceeded` (used by `traceroute`).\n• `ping` uses `ICMP Echo Request` and `Echo Reply`; ICMP runs directly inside IP (L3).\n• Losing a single IP fragment forces retransmitting the entire datagram—avoid fragmentation via `DF = 1` + PMTUD.",
    "keyConcepts": [
      "ttl",
      "mtu",
      "mss",
      "ip fragmentation",
      "pmtud",
      "icmp",
      "ping",
      "traceroute",
      "ecmp"
    ],
    "interviewQuestions": [],
    "sourceId": "rfc-tcp-ip-suite"
  },
  {
    "id": "cn-mod-7-compare",
    "subject": "cn",
    "topicId": "cn-mod-7",
    "topic": "IP Forwarding, Fragmentation & ICMP",
    "section": "CN Module 7 · Trade-offs",
    "title": "IP Fragmentation vs Path MTU Discovery (PMTUD) & MTU vs MSS",
    "content": "MTU (1500B on standard Ethernet) caps the entire L3 IP packet, whereas TCP MSS (typically 1460B on IPv4) caps only the L4 TCP payload. Mid-path IPv4 fragmentation hurts throughput because losing one fragment drops the whole datagram, so modern IPv4 (`DF=1`) and IPv6 rely on PMTUD (`ICMP Fragmentation Needed`) to size packets cleanly at the sender.",
    "keyConcepts": [
      "mtu vs mss",
      "fragmentation vs pmtud",
      "pmtud black hole",
      "jumbo frames"
    ],
    "interviewQuestions": [],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "cn-mod-7-qa",
    "subject": "cn",
    "topicId": "cn-mod-7",
    "topic": "IP Forwarding, Fragmentation & ICMP",
    "section": "CN Module 7 · Interview Q&A",
    "title": "IP Forwarding & ICMP — High-Yield Interview Q&A",
    "content": "Q: How does `traceroute` discover intermediate routers?\nA: It sends probes with `TTL = 1, 2, 3...`; each router that decrements TTL to 0 returns `ICMP Time Exceeded`, revealing its hop IP.\n\nQ: Why does blocking ALL ICMP packets cause a 'PMTUD Black Hole'?\nA: Dropping `ICMP Fragmentation Needed` prevents senders from learning about smaller tunnel MTUs (like 1400B VPNs), causing large HTTPS responses to vanish silently.\n\nQ: Why does ECMP hash on the 5-tuple instead of per-packet round-robin?\nA: Per-packet spraying reorders TCP packets across paths, triggering false 3-Dup-ACK fast retransmits.",
    "keyConcepts": [
      "how traceroute works ttl",
      "pmtud black hole icmp",
      "ecmp 5-tuple hashing"
    ],
    "interviewQuestions": [
      "How does traceroute work?",
      "What is a PMTUD Black Hole?",
      "Why does ECMP use 5-tuple flow hashing?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "cn-mod-8-core",
    "subject": "cn",
    "topicId": "cn-mod-8",
    "topic": "Intra-Domain Routing: RIP & OSPF",
    "section": "CN Module 8",
    "title": "Intra-Domain Routing: RIP & OSPF",
    "content": "Within a single organization or Autonomous System, Interior Gateway Protocols (IGPs) automatically compute shortest paths in the control plane to populate router forwarding tables. Distance-Vector protocols (RIP) share neighbor hop estimates via Bellman-Ford, while Link-State protocols (OSPF) flood full link maps so every router runs Dijkstra's SPF algorithm.\n\nKey Points:\n• Data plane forwards packets in nanoseconds using the FIB; Control plane runs RIP/OSPF to build routes.\n• RIP (Bellman-Ford, max 15 hops) suffers slow convergence and Count-to-Infinity on link failures.\n• OSPF (IP proto 89) floods LSAs, uses bandwidth-based costs, scales via hierarchical Areas anchored to `Area 0`, and converges quickly.",
    "keyConcepts": [
      "control plane vs data plane",
      "ospf",
      "rip",
      "dijkstra spf",
      "bellman-ford",
      "count-to-infinity",
      "split horizon",
      "poison reverse",
      "bfd"
    ],
    "interviewQuestions": [],
    "sourceId": "kurose-ross-8e"
  },
  {
    "id": "cn-mod-8-compare",
    "subject": "cn",
    "topicId": "cn-mod-8",
    "topic": "Intra-Domain Routing: RIP & OSPF",
    "section": "CN Module 8 · Trade-offs",
    "title": "OSPF (Link-State) vs RIP (Distance-Vector)",
    "content": "Distance-Vector (RIP) exchanges only neighbor distance vectors (minimal memory, trivial setup, but slow convergence, 15-hop limit, and Count-to-Infinity loops). Link-State (OSPF) uses more RAM/CPU to store the full area LSDB and run Dijkstra SPF, delivering sub-second convergence, bandwidth-aware metrics, and massive scalability via Areas.",
    "keyConcepts": [
      "ospf vs rip",
      "link-state vs distance-vector",
      "ospf areas dr bdr",
      "micro-loops"
    ],
    "interviewQuestions": [],
    "sourceId": "tanenbaum-cn-6e"
  },
  {
    "id": "cn-mod-8-qa",
    "subject": "cn",
    "topicId": "cn-mod-8",
    "topic": "Intra-Domain Routing: RIP & OSPF",
    "section": "CN Module 8 · Interview Q&A",
    "title": "Intra-Domain Routing — High-Yield Interview Q&A",
    "content": "Q: What is the Count-to-Infinity problem, and how far do Split Horizon / Poison Reverse solve it?\nA: After a link breaks, neighbors bounce stale indirect distances back and forth; Split Horizon and Poison Reverse stop 2-node loops, though 3+ router triangle loops can still occur.\n\nQ: Why does OSPF use Areas and elect a DR/BDR on Ethernet LANs?\nA: Areas confine LSA floods and SPF runs locally, while DR/BDR cuts `O(N^2)` LAN router adjacencies down to `O(N)`.\n\nQ: How does BFD speed up OSPF failover?\nA: Lightweight sub-second BFD probes detect physical link loss in tens of milliseconds.",
    "keyConcepts": [
      "count to infinity split horizon",
      "ospf areas dr bdr",
      "bfd fast failover"
    ],
    "interviewQuestions": [
      "Explain Count-to-Infinity and Split Horizon.",
      "Why does OSPF use Areas and DR/BDR elections?",
      "How does BFD accelerate link failure detection?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "cn-mod-9-core",
    "subject": "cn",
    "topicId": "cn-mod-9",
    "topic": "Inter-Domain Routing (BGP) & Anycast",
    "section": "CN Module 9",
    "title": "Inter-Domain Routing (BGP) & Anycast",
    "content": "Border Gateway Protocol (BGP) is the global routing protocol that connects independent Autonomous Systems (ISPs, clouds, enterprises) across the Internet using policy-driven Path-Vector announcements over TCP port 179. Anycast leverages BGP by announcing the same IP prefix from many global locations so users automatically reach the closest server.\n\nKey Points:\n• BGP selects paths using commercial policy (`LOCAL_PREF`: customer > peer > transit) before `AS-PATH` length.\n• Checking for your own ASN in `AS-PATH` prevents routing loops; RPKI (ROAs) defends against BGP prefix hijacking.\n• `eBGP` connects different ASes; `iBGP` distributes routes inside an AS (requiring a full mesh or Route Reflectors).",
    "keyConcepts": [
      "bgp",
      "autonomous system",
      "path-vector",
      "ebgp vs ibgp",
      "as-path",
      "anycast",
      "rpki",
      "hot-potato routing",
      "route reflector"
    ],
    "interviewQuestions": [],
    "sourceId": "cloudflare-learning-networking"
  },
  {
    "id": "cn-mod-9-compare",
    "subject": "cn",
    "topicId": "cn-mod-9",
    "topic": "Inter-Domain Routing (BGP) & Anycast",
    "section": "CN Module 9 · Trade-offs",
    "title": "OSPF (IGP) vs BGP (EGP) & eBGP vs iBGP",
    "content": "IGPs like OSPF optimize technical link cost inside one trusted Autonomous System, whereas BGP (EGP) prioritizes business policy and trust boundaries across independent ASes. Within an AS, `eBGP` learns external routes across AS borders while `iBGP` propagates them internally (forbidding `iBGP -> iBGP` re-advertisement unless Route Reflectors are configured).",
    "keyConcepts": [
      "ospf vs bgp",
      "ebgp vs ibgp",
      "valley-free routing",
      "as-path prepending",
      "anycast tcp stability"
    ],
    "interviewQuestions": [],
    "sourceId": "kurose-ross-8e"
  },
  {
    "id": "cn-mod-9-qa",
    "subject": "cn",
    "topicId": "cn-mod-9",
    "topic": "Inter-Domain Routing (BGP) & Anycast",
    "section": "CN Module 9 · Interview Q&A",
    "title": "BGP & Anycast — High-Yield Interview Q&A",
    "content": "Q: Why did a misconfigured `/24` BGP leak hijack traffic away from a legitimate `/22`?\nA: IP forwarding always obeys Longest Prefix Match before BGP path attributes, so routers worldwide preferred the more specific `/24`—which RPKI + prefix filters prevent.\n\nQ: What is Hot-Potato Routing?\nA: An ISP hands off outbound traffic at the peering exit point closest to the source to minimize its internal backbone transit cost.\n\nQ: Why do public BGP tables reject prefixes longer than `/24`?\nA: To keep core router FIB/TCAM memory bounded.",
    "keyConcepts": [
      "bgp /24 hijack longest prefix match",
      "hot-potato routing",
      "bgp /24 filter limit"
    ],
    "interviewQuestions": [
      "Why can announcing a /24 hijack a /22 prefix?",
      "What is Hot-Potato Routing?",
      "Why are prefixes longer than /24 filtered in public BGP?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "cn-mod-10-core",
    "subject": "cn",
    "topicId": "cn-mod-10",
    "topic": "DNS Resolution, Caching & Record Types",
    "section": "CN Module 10",
    "title": "DNS Resolution, Caching & Record Types",
    "content": "The Domain Name System (DNS) is a distributed, cached directory that translates human domain names into IP addresses and mail/service metadata. When a local cache misses, a recursive resolver walks Root, Top-Level Domain (TLD), and Authoritative nameservers iteratively and caches answers according to each record's TTL.\n\nKey Points:\n• Lookup chain: Browser cache -> OS `/etc/hosts` & stub cache -> Recursive Resolver -> Root (`.`) -> TLD (`.com`) -> Authoritative NS.\n• Record types: `A` (IPv4), `AAAA` (IPv6), `CNAME` (alias), `MX` (mail), `TXT` (verification/SPF), `PTR` (reverse IP).\n• Uses UDP port 53 for speed and TCP port 53 when responses truncate (`TC=1`) or for zone transfers; DoH/DoT encrypts queries.",
    "keyConcepts": [
      "dns",
      "recursive vs iterative",
      "ttl",
      "a record",
      "aaaa",
      "cname",
      "mx",
      "txt",
      "dnssec",
      "doh",
      "dot"
    ],
    "interviewQuestions": [],
    "sourceId": "kurose-ross-8e"
  },
  {
    "id": "cn-mod-10-compare",
    "subject": "cn",
    "topicId": "cn-mod-10",
    "topic": "DNS Resolution, Caching & Record Types",
    "section": "CN Module 10 · Trade-offs",
    "title": "Recursive vs Iterative DNS, UDP vs TCP Port 53 & DNSSEC vs DoH",
    "content": "Stub clients send recursive queries so one resolver chases the whole tree, whereas Root/TLD servers answer fast iterative referrals to stay stateless at global scale. DNSSEC signs records end-to-end against cache poisoning (without hiding domain names), while DoH/DoT encrypts the client-to-resolver hop for privacy.",
    "keyConcepts": [
      "recursive vs iterative dns",
      "udp 53 vs tcp 53",
      "dnssec vs doh",
      "cname flattening apex",
      "glue records"
    ],
    "interviewQuestions": [],
    "sourceId": "cloudflare-learning-networking"
  },
  {
    "id": "cn-mod-10-qa",
    "subject": "cn",
    "topicId": "cn-mod-10",
    "topic": "DNS Resolution, Caching & Record Types",
    "section": "CN Module 10 · Interview Q&A",
    "title": "DNS Resolution & Records — High-Yield Interview Q&A",
    "content": "Q: Why can't you put a standard `CNAME` on a naked root domain (`example.com`), and how do CDNs solve it?\nA: A `CNAME` cannot coexist with mandatory `SOA`/`NS` records at the zone apex; providers use `ALIAS`/`ANAME`/CNAME flattening to resolve the target internally and serve `A`/`AAAA` records.\n\nQ: How do you prepare DNS before migrating a server IP?\nA: Lower the record's TTL (e.g., to 60s) at least one old-TTL period before cutover so cached records expire rapidly.\n\nQ: What are Glue Records?\nA: `A`/`AAAA` IPs stored in the parent TLD zone for `ns1.example.com` to break circular nameserver dependencies.",
    "keyConcepts": [
      "cname zone apex flattening",
      "lower dns ttl before migration",
      "dns glue records"
    ],
    "interviewQuestions": [
      "Why is a standard CNAME disallowed at a zone apex?",
      "How do you lower downtime during a DNS IP migration?",
      "What are DNS Glue Records?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "cn-mod-11-core",
    "subject": "cn",
    "topicId": "cn-mod-11",
    "topic": "UDP & Transport Layer Multiplexing",
    "section": "CN Module 11",
    "title": "UDP & Transport Layer Multiplexing",
    "content": "UDP (User Datagram Protocol) provides lightweight, connectionless process-to-process delivery with a tiny 8-byte header and zero handshake or retransmission delays. It preserves datagram boundaries and powers latency-critical protocols like DNS, WebRTC, gaming, and HTTP/3 (QUIC).\n\nKey Points:\n• 8-byte header: Source Port, Destination Port, Length, and Checksum (mandatory in IPv6 since IPv6 lacks an L3 checksum).\n• UDP servers demultiplex on `(dst_ip, dst_port)` (2-tuple), whereas TCP demultiplexes on the full 4-tuple.\n• UDP has no built-in congestion control—custom protocols like QUIC implement congestion control and Connection ID migration in user space.",
    "keyConcepts": [
      "udp",
      "multiplexing",
      "demultiplexing",
      "8-byte header",
      "quic",
      "connection migration",
      "udp amplification",
      "datagram"
    ],
    "interviewQuestions": [],
    "sourceId": "rfc-tcp-ip-suite"
  },
  {
    "id": "cn-mod-11-compare",
    "subject": "cn",
    "topicId": "cn-mod-11",
    "topic": "UDP & Transport Layer Multiplexing",
    "section": "CN Module 11 · Trade-offs",
    "title": "TCP vs UDP & QUIC Connection Migration",
    "content": "TCP provides an ordered, reliable byte stream over a 4-tuple (breaking when a mobile device changes IP from Wi-Fi to 5G), whereas UDP delivers discrete datagrams without ordering, handshakes, or congestion control. Built atop UDP, QUIC adds 1-RTT/0-RTT TLS encryption, stream multiplexing, and a `Connection ID` so connections survive Wi-Fi-to-5G handoffs seamlessly.",
    "keyConcepts": [
      "tcp vs udp",
      "2-tuple vs 4-tuple demultiplexing",
      "quic vs tcp+tls",
      "connected udp socket"
    ],
    "interviewQuestions": [],
    "sourceId": "kurose-ross-8e"
  },
  {
    "id": "cn-mod-11-qa",
    "subject": "cn",
    "topicId": "cn-mod-11",
    "topic": "UDP & Transport Layer Multiplexing",
    "section": "CN Module 11 · Interview Q&A",
    "title": "UDP & Transport Multiplexing — High-Yield Interview Q&A",
    "content": "Q: Why is the UDP checksum mandatory in IPv6 even though it was optional in IPv4?\nA: IPv6 dropped the Layer-3 header checksum, so L4 UDP needs the pseudo-header checksum to catch corrupted IP addresses.\n\nQ: What happens if a `recvfrom()` buffer is smaller than an arriving UDP datagram?\nA: UDP delivers up to the buffer size and discards the remaining trailing bytes of that datagram.\n\nQ: Why are open UDP services prone to DDoS Amplification?\nA: Without a 3-way handshake verifying `src_ip`, spoofed tiny requests bounce huge UDP replies toward the victim.",
    "keyConcepts": [
      "udp checksum mandatory ipv6",
      "udp recvfrom truncation",
      "udp ddos amplification"
    ],
    "interviewQuestions": [
      "Why is the UDP checksum mandatory in IPv6?",
      "What happens when recvfrom() buffer is too small for a UDP datagram?",
      "Why is UDP vulnerable to amplification DDoS?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "cn-mod-12-core",
    "subject": "cn",
    "topicId": "cn-mod-12",
    "topic": "TCP Handshake, State Machine & Flow Control",
    "section": "CN Module 12",
    "title": "TCP Handshake, State Machine & Flow Control",
    "content": "TCP provides a reliable, ordered, full-duplex byte stream using a 3-way handshake (`SYN`, `SYN-ACK`, `ACK`) to synchronize sequence numbers and a 4-way teardown (`FIN`/`ACK`) to close both directions cleanly. Flow control protects the receiver's socket buffer by advertising free space (`rwnd`) in every acknowledgment.\n\nKey Points:\n• The 3-way handshake verifies bidirectional reachability and randomizes ISNs; SYN Cookies defend against half-open SYN floods.\n• The active closer holds `TIME_WAIT` (`2 * MSL`) so a lost final `ACK` can be resent and delayed duplicate packets expire safely.\n• `CLOSE_WAIT` leaks mean the app forgot to call `close()`; enable `TCP_NODELAY` to avoid Nagle + Delayed ACK stalls.",
    "keyConcepts": [
      "tcp 3-way handshake",
      "syn",
      "ack",
      "fin",
      "rst",
      "time_wait",
      "close_wait",
      "flow control",
      "rwnd",
      "syn cookies",
      "nagle",
      "tcp_nodelay"
    ],
    "interviewQuestions": [],
    "sourceId": "rfc-tcp-ip-suite"
  },
  {
    "id": "cn-mod-12-compare",
    "subject": "cn",
    "topicId": "cn-mod-12",
    "topic": "TCP Handshake, State Machine & Flow Control",
    "section": "CN Module 12 · Trade-offs",
    "title": "TIME_WAIT vs CLOSE_WAIT & Nagle's Algorithm vs TCP_NODELAY",
    "content": "`TIME_WAIT` is normal healthy state on the active closer lasting `2 * MSL` for teardown safety, whereas piling up `CLOSE_WAIT` sockets indicates an application bug failing to call `close()` after peer `FIN`. Nagle's algorithm coalesces tiny writes to save header overhead, yet paired with receiver Delayed ACKs it stalls RPCs by 40–200 ms—so interactive backends set `TCP_NODELAY`.",
    "keyConcepts": [
      "time_wait vs close_wait",
      "nagle vs tcp_nodelay",
      "window scaling",
      "zero window probe",
      "silly window syndrome"
    ],
    "interviewQuestions": [],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "cn-mod-12-qa",
    "subject": "cn",
    "topicId": "cn-mod-12",
    "topic": "TCP Handshake, State Machine & Flow Control",
    "section": "CN Module 12 · Interview Q&A",
    "title": "TCP Handshake & Flow Control — High-Yield Interview Q&A",
    "content": "Q: Why is `TIME_WAIT` (`2 * MSL`) essential in TCP teardown?\nA: It keeps the active closer alive to resend the final `ACK` if lost and prevents stale delayed packets from corrupting a new connection reusing the same 4-tuple.\n\nQ: How do SYN Cookies stop SYN Flood attacks?\nA: The server encodes state into its `SYN-ACK` sequence number and allocates zero socket memory until the client's valid 3rd `ACK` returns.\n\nQ: How do modern networks exceed TCP's 64 KB 16-bit `rwnd` cap?\nA: Via the TCP Window Scaling option negotiated during `SYN`/`SYN-ACK`.",
    "keyConcepts": [
      "why time_wait 2*msl",
      "how syn cookies work",
      "tcp window scaling"
    ],
    "interviewQuestions": [
      "Why does TCP wait in TIME_WAIT for 2*MSL?",
      "How do SYN Cookies mitigate SYN Floods?",
      "How does TCP Window Scaling overcome the 64 KB window limit?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "cn-mod-13-core",
    "subject": "cn",
    "topicId": "cn-mod-13",
    "topic": "TCP Congestion Control & Reliability",
    "section": "CN Module 13",
    "title": "TCP Congestion Control & Reliability",
    "content": "TCP Congestion Control keeps shared network routers from collapsing by dynamically adjusting the congestion window (`cwnd`) to match available bottleneck bandwidth. Using Slow Start, AIMD Congestion Avoidance, and Fast Retransmit on 3 duplicate ACKs, TCP recovers lost segments quickly and adapts to network load.\n\nKey Points:\n• Sender flight limit is `min(cwnd, rwnd)`: `rwnd` protects the receiver, `cwnd` protects the network.\n• Slow Start doubles `cwnd` per RTT up to `ssthresh`; Congestion Avoidance grows linearly (`+1 MSS / RTT`).\n• 3 Dup ACKs trigger Fast Retransmit + halve `cwnd` (Reno); RTO timeout drops `cwnd` to `1 MSS`; SACK recovers multi-packet losses in 1 RTT.",
    "keyConcepts": [
      "congestion control",
      "cwnd",
      "ssthresh",
      "slow start",
      "aimd",
      "fast retransmit",
      "tahoe vs reno",
      "cubic",
      "bbr",
      "sack",
      "ecn"
    ],
    "interviewQuestions": [],
    "sourceId": "kurose-ross-8e"
  },
  {
    "id": "cn-mod-13-compare",
    "subject": "cn",
    "topicId": "cn-mod-13",
    "topic": "TCP Congestion Control & Reliability",
    "section": "CN Module 13 · Trade-offs",
    "title": "Tahoe vs Reno, Loss-Based (CUBIC) vs Model-Based (BBR) & Flow vs Congestion Control",
    "content": "TCP Tahoe drops `cwnd` to 1 MSS on both timeouts and 3 duplicate ACKs, while Reno halves `cwnd` via Fast Recovery on 3 dup ACKs. Loss-based algorithms (Reno/CUBIC) fill router buffers until drops occur (causing bufferbloat), whereas BBR models bottleneck bandwidth and min-RTT directly to keep queues shallow and latency low.",
    "keyConcepts": [
      "tahoe vs reno",
      "cubic vs bbr",
      "flow control vs congestion control",
      "tcp incast",
      "karn's algorithm"
    ],
    "interviewQuestions": [],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "cn-mod-13-qa",
    "subject": "cn",
    "topicId": "cn-mod-13",
    "topic": "TCP Congestion Control & Reliability",
    "section": "CN Module 13 · Interview Q&A",
    "title": "TCP Congestion Control — High-Yield Interview Q&A",
    "content": "Q: Why does Reno react differently to 3 Duplicate ACKs vs an RTO Timeout?\nA: 3 Dup ACKs prove later segments are still reaching the receiver (mild single loss -> halve `cwnd`), whereas an RTO timeout implies traffic stalled completely (severe congestion -> reset `cwnd` to 1 MSS).\n\nQ: What problem does SACK solve?\nA: Selective Acknowledgment reports exact out-of-order byte blocks received so multiple packet drops in one window are recovered in a single RTT.\n\nQ: What is TCP Incast?\nA: Synchronized responses from N storage workers overflow a shallow switch port simultaneously, triggering mass RTO collapses.",
    "keyConcepts": [
      "3 dup acks vs timeout",
      "tcp sack multi-loss",
      "tcp incast datacenter"
    ],
    "interviewQuestions": [
      "Compare TCP Reno's response to 3 Dup ACKs vs an RTO timeout.",
      "How does TCP SACK improve multi-packet loss recovery?",
      "What causes TCP Incast in datacenters?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "cn-mod-14-core",
    "subject": "cn",
    "topicId": "cn-mod-14",
    "topic": "HTTP/1.1, HTTP/2, HTTP/3, WebSockets & gRPC",
    "section": "CN Module 14",
    "title": "HTTP/1.1, HTTP/2, HTTP/3, WebSockets & gRPC",
    "content": "HTTP powers web APIs through stateless request-response semantics that evolved from HTTP/1.1 sequential connections to HTTP/2 binary multiplexing and HTTP/3 over QUIC. Alongside HTTP, WebSockets, SSE, and gRPC serve specialized real-time streaming and low-overhead microservice RPC workloads.\n\nKey Points:\n• `GET`, `PUT`, and `DELETE` are idempotent (`POST` is not); use `Idempotency-Key` headers for safe payment retries.\n• HTTP/2 fixes HTTP/1.1 Head-of-Line blocking via multiplexed streams + HPACK, while HTTP/3 over QUIC eliminates TCP-level HOL blocking.\n• WebSockets = full-duplex bidirectional; SSE = lightweight server->client HTTP streaming; gRPC = HTTP/2 + binary Protobuf.",
    "keyConcepts": [
      "http/1.1",
      "http/2",
      "http/3",
      "head-of-line blocking",
      "idempotency",
      "websockets",
      "sse",
      "grpc",
      "etag",
      "401 vs 403",
      "502 vs 504"
    ],
    "interviewQuestions": [],
    "sourceId": "mdn-http-web-docs"
  },
  {
    "id": "cn-mod-14-compare",
    "subject": "cn",
    "topicId": "cn-mod-14",
    "topic": "HTTP/1.1, HTTP/2, HTTP/3, WebSockets & gRPC",
    "section": "CN Module 14 · Trade-offs",
    "title": "HTTP/1.1 vs HTTP/2 vs HTTP/3 & WebSockets vs SSE vs gRPC",
    "content": "HTTP/1.1 processes one request at a time per TCP socket; HTTP/2 multiplexes streams on one TCP socket (still suffering TCP packet-loss HOL blocking); HTTP/3 uses QUIC over UDP so one lost packet only pauses its own stream. For real-time apps, choose WebSockets for bidirectional chat/gaming, SSE for simple server-to-browser token streams, and gRPC for internal microservice RPCs.",
    "keyConcepts": [
      "http/1.1 vs http/2 vs http/3",
      "websockets vs sse",
      "grpc vs rest json",
      "hpack vs qpack"
    ],
    "interviewQuestions": [],
    "sourceId": "cloudflare-learning-networking"
  },
  {
    "id": "cn-mod-14-qa",
    "subject": "cn",
    "topicId": "cn-mod-14",
    "topic": "HTTP/1.1, HTTP/2, HTTP/3, WebSockets & gRPC",
    "section": "CN Module 14 · Interview Q&A",
    "title": "HTTP, WebSockets & gRPC — High-Yield Interview Q&A",
    "content": "Q: Why does gRPC need an L7 Load Balancer instead of a simple L4 Load Balancer?\nA: gRPC multiplexes thousands of RPCs over one persistent HTTP/2 TCP connection, so L4 per-connection routing pins all traffic to one backend pod—whereas L7 routes per-RPC stream.\n\nQ: What is the difference between `401 Unauthorized` and `403 Forbidden`?\nA: `401` means unauthenticated (missing/invalid credentials); `403` means authenticated yet lacking permission.\n\nQ: How do you make `POST /charges` idempotent across retries?\nA: Require a client-generated `Idempotency-Key` stored atomically with the response on the server.",
    "keyConcepts": [
      "grpc l7 vs l4 load balancer",
      "401 vs 403",
      "idempotency key post retries"
    ],
    "interviewQuestions": [
      "Why does gRPC require L7 load balancing instead of L4?",
      "Differentiate between HTTP 401 and 403.",
      "How do APIs make POST mutations idempotent?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "cn-mod-15-core",
    "subject": "cn",
    "topicId": "cn-mod-15",
    "topic": "TLS/HTTPS, PKI, Load Balancing & Network Security",
    "section": "CN Module 15",
    "title": "TLS/HTTPS, PKI, Load Balancing & Network Security",
    "content": "TLS/HTTPS secures web traffic by verifying server identity with CA-signed X.509 certificates, agreeing on ephemeral session keys via ECDHE, and encrypting streams with fast symmetric AES-GCM ciphers. Reverse proxies, firewalls, CORS policies, and Anycast edge scrubbing protect production services against interception and DDoS attacks.\n\nKey Points:\n• TLS 1.3 completes in 1 RTT (0-RTT resumption), enforces Perfect Forward Secrecy via ECDHE, and sends hostname via SNI.\n• Mutual TLS (mTLS) authenticates both client and server certificates for zero-trust microservices.\n• HSTS stops HTTP downgrade attacks, CORS governs cross-origin browser reads (`OPTIONS` preflight), and OCSP stapling speeds cert checks.",
    "keyConcepts": [
      "tls 1.3",
      "https",
      "pki",
      "perfect forward secrecy",
      "ecdhe",
      "sni",
      "mtls",
      "cors",
      "hsts",
      "reverse proxy",
      "ocsp stapling",
      "ddos"
    ],
    "interviewQuestions": [],
    "sourceId": "cloudflare-learning-networking"
  },
  {
    "id": "cn-mod-15-compare",
    "subject": "cn",
    "topicId": "cn-mod-15",
    "topic": "TLS/HTTPS, PKI, Load Balancing & Network Security",
    "section": "CN Module 15 · Trade-offs",
    "title": "Forward vs Reverse Proxy, Stateless vs Stateful Firewall & TLS Termination vs Passthrough",
    "content": "Forward proxies sit in front of clients (egress filtering/anonymity), while Reverse proxies sit in front of origin servers (TLS termination, L7 routing, caching, WAF). TLS Termination at the LB offloads crypto and enables L7 inspection, whereas L4 Passthrough (or DSR) keeps end-to-end TLS directly on backend servers without LB decryption.",
    "keyConcepts": [
      "forward vs reverse proxy",
      "stateless vs stateful firewall",
      "tls termination vs passthrough",
      "dsr load balancing",
      "l3/l4 vs l7 ddos"
    ],
    "interviewQuestions": [],
    "sourceId": "cloudflare-learning-networking"
  },
  {
    "id": "cn-mod-15-qa",
    "subject": "cn",
    "topicId": "cn-mod-15",
    "topic": "TLS/HTTPS, PKI, Load Balancing & Network Security",
    "section": "CN Module 15 · Interview Q&A",
    "title": "TLS, PKI & Network Security — High-Yield Interview Q&A",
    "content": "Q: What is Perfect Forward Secrecy (PFS), and why did TLS 1.3 remove static RSA key exchange?\nA: With ephemeral ECDHE, compromising a server's long-term private key years later still cannot decrypt previously recorded TLS traffic.\n\nQ: Why is `TLS 1.3 0-RTT` restricted to idempotent read requests?\nA: The 0-RTT first flight lacks single-use nonce freshness and can be replayed by an active network attacker.\n\nQ: How does SNI allow one CDN IP to serve thousands of HTTPS domains?\nA: The client sends the target hostname in plaintext `ClientHello` SNI so the proxy selects the right certificate before HTTP starts.",
    "keyConcepts": [
      "perfect forward secrecy ecdhe",
      "tls 1.3 0-rtt replay attack",
      "sni tls multi-domain"
    ],
    "interviewQuestions": [
      "Explain Perfect Forward Secrecy in TLS 1.3.",
      "Why is TLS 1.3 0-RTT vulnerable to replay attacks?",
      "What problem does TLS SNI solve?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "oops-mod-1-core",
    "subject": "oops",
    "topicId": "oops-mod-1",
    "topic": "OOP Paradigm & Core Pillars",
    "section": "OOPs Module 1",
    "title": "OOP Paradigm & Core Pillars",
    "content": "Object-Oriented Programming organizes software around cohesive objects that bundle private state together with the methods allowed to operate on that state. Its four foundational pillars are Encapsulation, Abstraction, Inheritance, and Polymorphism.\n\nKey Points:\n• Encapsulation protects internal data invariants via access control, while Abstraction hides implementation details behind a clean public contract.\n• Inheritance enables 'IS-A' reuse across class hierarchies, whereas Polymorphism lets callers invoke specialized subtype behavior through a shared interface.\n• Well-factored OO systems strive for High Cohesion (focused classes) and Low Coupling (narrow dependencies across module boundaries).",
    "keyConcepts": [
      "oop",
      "oops",
      "object oriented programming",
      "4 pillars",
      "encapsulation",
      "abstraction",
      "inheritance",
      "polymorphism",
      "cohesion",
      "coupling"
    ],
    "interviewQuestions": [],
    "sourceId": "oracle-java-docs"
  },
  {
    "id": "oops-mod-1-compare",
    "subject": "oops",
    "topicId": "oops-mod-1",
    "topic": "OOP Paradigm & Core Pillars",
    "section": "OOPs Module 1 · Trade-offs",
    "title": "Procedural vs OOP & Encapsulation vs Abstraction",
    "content": "Procedural programming separates shared data structs from global functions, which works well for small scripts but spreads invariant checks across callers as systems grow; OOP binds state and validation together inside objects. Encapsulation is the 'how' (hiding state via private fields and invariant guards), whereas Abstraction is the 'what' (exposing only essential high-level capabilities to clients).",
    "keyConcepts": [
      "procedural vs oop",
      "encapsulation vs abstraction",
      "high cohesion",
      "low coupling",
      "data hiding"
    ],
    "interviewQuestions": [],
    "sourceId": "oracle-java-docs"
  },
  {
    "id": "oops-mod-1-qa",
    "subject": "oops",
    "topicId": "oops-mod-1",
    "topic": "OOP Paradigm & Core Pillars",
    "section": "OOPs Module 1 · Interview Q&A",
    "title": "OOP Core Pillars — High-Yield Interview Q&A",
    "content": "Q: What is the practical difference between Encapsulation and Abstraction?\nA: Abstraction focuses on simplifying complexity from the caller's perspective (what an object does via an interface), while Encapsulation hides internal representation and guards invariants from external tampering (private fields plus controlled methods).\n\nQ: Why do engineers aim for High Cohesion and Low Coupling?\nA: High cohesion keeps related behavior together so classes are easy to understand, while low coupling minimizes ripple effects when another module changes.\n\nQ: Name a scenario where procedural or functional style fits better than heavy OOP.\nA: Pure data-transformation pipelines, stateless math utilities, and performance-critical tight numeric loops often stay simpler without deep object hierarchies.",
    "keyConcepts": [
      "encapsulation vs abstraction qa",
      "cohesion and coupling",
      "oop trade-offs"
    ],
    "interviewQuestions": [
      "Differentiate between Encapsulation and Abstraction with a real example.",
      "Why are High Cohesion and Low Coupling core goals in OOP?",
      "When might procedural code outperform OOP hierarchies?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "oops-mod-2-core",
    "subject": "oops",
    "topicId": "oops-mod-2",
    "topic": "Classes, Objects & Memory Lifecycle",
    "section": "OOPs Module 2",
    "title": "Classes, Objects & Memory Lifecycle",
    "content": "A class is a compile-time blueprint describing fields and methods, while an object is a runtime instance allocated in memory with its own state. Local variables and object references live on each thread's call stack, whereas dynamically constructed objects reside on the shared heap.\n\nKey Points:\n• The implicit `this` (or `self`) pointer tells an instance method which concrete object's fields to read or update.\n• Languages like Java and Python pass object references strictly by value: mutating fields modifies the caller's object, but reassigning the parameter variable does not.\n• `static` members belong to the class itself rather than any instance and cannot access `this` directly.",
    "keyConcepts": [
      "class vs object",
      "stack vs heap",
      "this pointer",
      "pass by value",
      "static members",
      "memory lifecycle"
    ],
    "interviewQuestions": [],
    "sourceId": "oracle-java-docs"
  },
  {
    "id": "oops-mod-2-compare",
    "subject": "oops",
    "topicId": "oops-mod-2",
    "topic": "Classes, Objects & Memory Lifecycle",
    "section": "OOPs Module 2 · Trade-offs",
    "title": "Stack vs Heap Allocation & Instance vs Static Members",
    "content": "Stack allocation moves a stack pointer in nanoseconds and cleans up automatically on function return, whereas Heap allocation supports dynamic lifetimes across threads at the cost of allocator/GC overhead and heap pointer indirection. Instance members represent per-object state bound to `this`, while `static` members share one class-wide value (requiring thread synchronization if mutable).",
    "keyConcepts": [
      "stack vs heap allocation",
      "instance vs static",
      "pass by reference vs value",
      "this reference"
    ],
    "interviewQuestions": [],
    "sourceId": "oracle-java-docs"
  },
  {
    "id": "oops-mod-2-qa",
    "subject": "oops",
    "topicId": "oops-mod-2",
    "topic": "Classes, Objects & Memory Lifecycle",
    "section": "OOPs Module 2 · Interview Q&A",
    "title": "Objects, References & Memory — High-Yield Interview Q&A",
    "content": "Q: Is Java pass-by-value or pass-by-reference for objects?\nA: Java is strictly pass-by-value: for objects, the value copied into the parameter is the reference address, so mutating fields changes the shared heap object while reassigning the parameter does not affect the caller's variable.\n\nQ: Why can't a `static` method access an instance field directly?\nA: Static methods execute on the class without a `this` instance pointer, so they do not know which heap object's field you mean unless given an explicit reference.\n\nQ: When is C++ stack allocation preferred over `new` heap allocation?\nA: For small, scope-bound objects, stack allocation avoids heap fragmentation, skips manual `delete`, and keeps CPU cache locality high.",
    "keyConcepts": [
      "java pass by value",
      "static context this",
      "cpp stack vs heap"
    ],
    "interviewQuestions": [
      "Explain why Java is pass-by-value even when passing objects.",
      "Why cannot static methods reference instance variables directly?",
      "How does object allocation differ between Java and C++?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "oops-mod-3-core",
    "subject": "oops",
    "topicId": "oops-mod-3",
    "topic": "Constructors, Destructors & RAII",
    "section": "OOPs Module 3",
    "title": "Constructors, Destructors & RAII",
    "content": "Constructors initialize a newly created object's valid starting state before any external code interacts with it, whereas destructors clean up resources when an object's lifetime ends. Proper ownership patterns such as deep copying and RAII prevent dangling pointers, double frees, and leaked OS handles.\n\nKey Points:\n• Chaining constructors (`this()` / `super()`) initializes parent state first and centralizes invariant checks.\n• Shallow copy duplicates only pointer/reference values (sharing nested mutable objects), whereas deep copy duplicates nested structures independently.\n• RAII in C++ binds locks, sockets, and file handles to destructor scopes, while Java/Python rely on `try-with-resources`/`with` rather than non-deterministic GC finalizers.",
    "keyConcepts": [
      "constructor",
      "destructor",
      "raii",
      "shallow copy",
      "deep copy",
      "copy constructor",
      "try with resources",
      "rule of five"
    ],
    "interviewQuestions": [],
    "sourceId": "cppreference-oop"
  },
  {
    "id": "oops-mod-3-compare",
    "subject": "oops",
    "topicId": "oops-mod-3",
    "topic": "Constructors, Destructors & RAII",
    "section": "OOPs Module 3 · Trade-offs",
    "title": "Shallow vs Deep Copy & RAII vs Garbage Collection",
    "content": "Shallow copy is `O(1)` and cheap for immutable fields, but mutating shared nested lists or freeing raw pointers twice causes subtle bugs unless replaced by a deep copy or smart-pointer ownership. RAII provides deterministic `microsecond`-exact resource cleanup on scope exit (even during exceptions), whereas Garbage Collection automates heap reclamation yet leaves external handles open until explicitly closed.",
    "keyConcepts": [
      "shallow vs deep copy",
      "raii vs garbage collection",
      "smart pointers vs raw pointers",
      "deterministic cleanup"
    ],
    "interviewQuestions": [],
    "sourceId": "cppreference-oop"
  },
  {
    "id": "oops-mod-3-qa",
    "subject": "oops",
    "topicId": "oops-mod-3",
    "topic": "Constructors, Destructors & RAII",
    "section": "OOPs Module 3 · Interview Q&A",
    "title": "Constructors, Copies & RAII — High-Yield Interview Q&A",
    "content": "Q: What breaks when a class holding a raw heap pointer relies on the compiler-generated shallow copy constructor?\nA: Two objects end up pointing to the exact same heap buffer, causing unintended shared mutations and a double-free crash when both destructors execute.\n\nQ: What is RAII and why is `std::lock_guard` a classic example?\nA: Resource Acquisition Is Initialization acquires a resource in the constructor and releases it in the destructor, so a mutex is guaranteed to unlock even if an early return or exception unwinds the stack.\n\nQ: Why shouldn't Java classes release DB connections inside `finalize()`?\nA: Finalizers run unpredictably on GC threads (and may never run before exhaustion); `AutoCloseable` with `try-with-resources` closes handles deterministically.",
    "keyConcepts": [
      "copy constructor double free",
      "raii lock guard",
      "java finalize deprecation"
    ],
    "interviewQuestions": [
      "Explain shallow copy vs deep copy and the double-free bug.",
      "What is RAII in C++ and why does it prevent resource leaks?",
      "Why does Java prefer try-with-resources over finalize()?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "oops-mod-4-core",
    "subject": "oops",
    "topicId": "oops-mod-4",
    "topic": "Encapsulation, Access Modifiers & Immutability",
    "section": "OOPs Module 4",
    "title": "Encapsulation, Access Modifiers & Immutability",
    "content": "Access modifiers restrict visibility so objects maintain strict internal invariants and avoid external corruption. Combining strong encapsulation with defensive copying produces immutable value objects that are simple to reason about and naturally thread-safe.\n\nKey Points:\n• Keep fields `private` rather than exposing raw state or trivial boilerplate getters and setters that add zero validation.\n• Return defensive copies or unmodifiable views when exposing internal mutable collections or `Date` objects.\n• Immutable classes (`final` class, `private final` fields, no mutators) cannot suffer concurrent races or break `HashMap` bucket lookups after insertion.",
    "keyConcepts": [
      "encapsulation",
      "access modifiers",
      "private protected public",
      "immutability",
      "defensive copying",
      "anemic domain model"
    ],
    "interviewQuestions": [],
    "sourceId": "effective-java-3e"
  },
  {
    "id": "oops-mod-4-compare",
    "subject": "oops",
    "topicId": "oops-mod-4",
    "topic": "Encapsulation, Access Modifiers & Immutability",
    "section": "OOPs Module 4 · Trade-offs",
    "title": "Mutable Entities vs Immutable Value Objects & Java Record vs Class",
    "content": "Mutable entities model long-lived stateful identities (like an `Order` whose status transitions from Pending to Paid), while Immutable value objects (`Money`, `LocalDate`, `String`) avoid aliasing bugs and require zero locking across threads at the minor cost of allocating new objects on change. Java `record` removes boilerplate for pure data carriers, whereas standard classes suit rich mutable invariants and hidden state.",
    "keyConcepts": [
      "mutable vs immutable",
      "java record vs class",
      "getter setter vs rich behavior",
      "defensive copy cost"
    ],
    "interviewQuestions": [],
    "sourceId": "effective-java-3e"
  },
  {
    "id": "oops-mod-4-qa",
    "subject": "oops",
    "topicId": "oops-mod-4",
    "topic": "Encapsulation, Access Modifiers & Immutability",
    "section": "OOPs Module 4 · Interview Q&A",
    "title": "Encapsulation & Immutability — High-Yield Interview Q&A",
    "content": "Q: How can a class with `private final List<String> items` still accidentally break immutability?\nA: If the constructor assigns the caller's list directly or a getter returns `items` directly without copying (`List.copyOf`), external callers can mutate the underlying list.\n\nQ: Why do `private` fields with blind public getters and setters for every field violate real encapsulation?\nA: Unchecked getters/setters turn an object into a passive data bag ('anemic model') instead of letting domain methods like `account.debit(amount)` guard invariants.\n\nQ: List the standard recipe to make a Java class truly immutable.\nA: Make the class `final` (or use private constructors + factory), make all fields `private final`, omit mutators, and defensively copy mutable constructor arguments and getters.",
    "keyConcepts": [
      "immutable list defensive copy",
      "anemic domain model",
      "immutable class recipe"
    ],
    "interviewQuestions": [
      "How do you design a truly immutable class in Java or Python?",
      "Why isn't making fields private with public getters/setters enough for encapsulation?",
      "Why are immutable objects preferred as HashMap keys?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "oops-mod-5-core",
    "subject": "oops",
    "topicId": "oops-mod-5",
    "topic": "Object Relationships: Association, Aggregation & Composition",
    "section": "OOPs Module 5",
    "title": "Object Relationships: Association, Aggregation & Composition",
    "content": "Object-oriented systems connect objects through structured relationships ranging from loose acquaintance to strict ownership. Understanding the difference between `IS-A` inheritance and `HAS-A` relationships determines whether your class hierarchy stays flexible or turns brittle.\n\nKey Points:\n• Association links independent objects (`Student` and `Course`), while Dependency (`USES-A`) is a temporary method parameter or local helper usage.\n• Aggregation is weak `HAS-A` where parts outlive the container (`Team` and `Player`), whereas Composition is strong owning `HAS-A` where children die with the parent (`House` and `Room`).\n• Favor Composition over Inheritance when reusing or swapping behavior so subclasses are not trapped by parent internals.",
    "keyConcepts": [
      "association",
      "aggregation",
      "composition",
      "dependency uses-a",
      "is-a vs has-a",
      "favor composition over inheritance"
    ],
    "interviewQuestions": [],
    "sourceId": "gof-design-patterns"
  },
  {
    "id": "oops-mod-5-compare",
    "subject": "oops",
    "topicId": "oops-mod-5",
    "topic": "Object Relationships: Association, Aggregation & Composition",
    "section": "OOPs Module 5 · Trade-offs",
    "title": "Aggregation vs Composition & Inheritance vs Composition",
    "content": "Aggregation shares externally created references with independent lifecycles, while Composition constructs and exclusively owns its parts (`cascade delete`). Inheritance gives concise white-box reuse but statically locks behavior at compile time and breaks encapsulation across subclass boundaries, whereas Composition uses clean black-box delegation that can swap strategies dynamically at runtime.",
    "keyConcepts": [
      "aggregation vs composition lifecycle",
      "inheritance vs composition",
      "white-box vs black-box reuse"
    ],
    "interviewQuestions": [],
    "sourceId": "gof-design-patterns"
  },
  {
    "id": "oops-mod-5-qa",
    "subject": "oops",
    "topicId": "oops-mod-5",
    "topic": "Object Relationships: Association, Aggregation & Composition",
    "section": "OOPs Module 5 · Interview Q&A",
    "title": "Object Relationships — High-Yield Interview Q&A",
    "content": "Q: Give a crisp real-world contrast between Aggregation and Composition.\nA: A `Playlist` and `Song` use Aggregation (deleting the playlist keeps the song files intact), whereas an `Order` and its `OrderLineItem` use Composition (deleting the order removes its line items).\n\nQ: Why does Effective Java recommend composition over inheriting from `HashSet` to count insertions?\nA: Inheriting from a concrete class couples your code to internal self-calls (`addAll` calling `add`), causing double-counting bugs when base implementation details change.\n\nQ: Should `Stack` extend `Vector` in Java?\nA: No; extending `Vector` exposes random-index `insertElementAt()` methods that break LIFO invariants—`ArrayDeque` composition (`Deque`) is much cleaner.",
    "keyConcepts": [
      "aggregation vs composition example",
      "effective java instrumented hashset",
      "stack extends vector flaw"
    ],
    "interviewQuestions": [
      "Differentiate between Association, Aggregation, and Composition.",
      "Explain why 'Favor Composition over Inheritance' is emphasized in GoF and Effective Java.",
      "Why was having java.util.Stack extend Vector a design mistake?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "oops-mod-6-core",
    "subject": "oops",
    "topicId": "oops-mod-6",
    "topic": "Inheritance, Method Resolution & Diamond Problem",
    "section": "OOPs Module 6",
    "title": "Inheritance, Method Resolution & Diamond Problem",
    "content": "Inheritance allows specialized child classes to reuse and extend behavior from parent classes while initializing base state via `super`. When a class inherits along two paths from a shared ancestor, ambiguity arises in the classic Diamond Problem.\n\nKey Points:\n• Constructors always chain from the root ancestor down to the leaf subclass so inherited fields are valid before subclass initialization.\n• Java avoids state-diamond ambiguity by forbidding multiple class inheritance and requiring explicit `InterfaceA.super.method()` disambiguation for conflicting interface `default` methods.\n• C++ solves duplicate ancestor subobjects via `virtual` base inheritance, while Python resolves lookup order deterministically using C3 Linearization (`MRO`).",
    "keyConcepts": [
      "inheritance",
      "super chaining",
      "diamond problem",
      "multiple inheritance",
      "virtual inheritance",
      "c3 linearization mro",
      "fragile base class"
    ],
    "interviewQuestions": [],
    "sourceId": "oracle-java-docs"
  },
  {
    "id": "oops-mod-6-compare",
    "subject": "oops",
    "topicId": "oops-mod-6",
    "topic": "Inheritance, Method Resolution & Diamond Problem",
    "section": "OOPs Module 6 · Trade-offs",
    "title": "Single + Interfaces (Java) vs Virtual Multiple Inheritance (C++) vs C3 MRO (Python)",
    "content": "Java avoids diamond state duplication completely by limiting classes to single inheritance while permitting multiple behavioral interfaces. C++ supports full multiple inheritance using `virtual` base pointers when diamonds share state (adding slight offset indirection), whereas Python accepts multiple inheritance and linearizes supercalls using C3 MRO (requiring cooperative `super()` usage).",
    "keyConcepts": [
      "java vs cpp vs python diamond",
      "virtual base class overhead",
      "fragile base class problem"
    ],
    "interviewQuestions": [],
    "sourceId": "oracle-java-docs"
  },
  {
    "id": "oops-mod-6-qa",
    "subject": "oops",
    "topicId": "oops-mod-6",
    "topic": "Inheritance, Method Resolution & Diamond Problem",
    "section": "OOPs Module 6 · Interview Q&A",
    "title": "Inheritance & Diamond Problem — High-Yield Interview Q&A",
    "content": "Q: What bug happens if a superclass constructor calls an overridable method?\nA: Subclass fields have not been initialized yet, so the overridden method runs on default `0`/`null` values and causes subtle initialization crashes.\n\nQ: How does Java 8+ handle two interfaces declaring the same `default` method signature?\nA: The compiler refuses ambiguous inheritance and forces the implementing class to override the method (optionally forwarding via `InterfaceA.super.foo()`).\n\nQ: What is the Fragile Base Class problem?\nA: Apparently safe internal edits to a superclass break subclasses unexpectedly because inheritance exposes internal override hooks across module boundaries.",
    "keyConcepts": [
      "overridable method in constructor",
      "java default method conflict",
      "fragile base class"
    ],
    "interviewQuestions": [
      "How do C++, Java, and Python solve the Diamond Problem differently?",
      "Why should constructors never call overridable methods?",
      "Explain the Fragile Base Class problem."
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "oops-mod-7-core",
    "subject": "oops",
    "topicId": "oops-mod-7",
    "topic": "Compile-Time vs Runtime Polymorphism & vtables",
    "section": "OOPs Module 7",
    "title": "Compile-Time vs Runtime Polymorphism & vtables",
    "content": "Polymorphism lets a uniform call syntax execute specialized behaviors depending on parameter types at compile time or concrete object identity at runtime. Under the hood, dynamic dispatch uses a per-class virtual method table (`vtable`) pointed to by each object's hidden `vptr`.\n\nKey Points:\n• Method Overloading binds at compile time based on parameter types and arity, whereas Method Overriding resolves dynamically at runtime against the actual heap object.\n• `static`, `private`, and `final` methods—plus all field accesses—are resolved statically at compile time using the reference type, never polymorphic dispatch.\n• In C++, base classes with virtual functions must declare a `virtual` destructor so `delete basePtr` runs derived destructors properly.",
    "keyConcepts": [
      "compile-time polymorphism",
      "runtime polymorphism",
      "overloading vs overriding",
      "vtable",
      "vptr",
      "virtual destructor",
      "dynamic dispatch"
    ],
    "interviewQuestions": [],
    "sourceId": "cppreference-oop"
  },
  {
    "id": "oops-mod-7-compare",
    "subject": "oops",
    "topicId": "oops-mod-7",
    "topic": "Compile-Time vs Runtime Polymorphism & vtables",
    "section": "OOPs Module 7 · Trade-offs",
    "title": "Static Dispatch vs Dynamic vtable Dispatch",
    "content": "Static dispatch (overloading, templates, `final` methods) resolves direct addresses at compile time, enabling compiler inlining and zero runtime overhead. Dynamic dispatch via `vtable` unlocks open extensibility across plugins/subtypes at the minor cost of one hidden `vptr` per object and an indirect pointer dereference (often devirtualized by modern JIT compilers).",
    "keyConcepts": [
      "static vs dynamic dispatch",
      "vtable cost",
      "jit devirtualization",
      "method hiding vs overriding"
    ],
    "interviewQuestions": [],
    "sourceId": "cppreference-oop"
  },
  {
    "id": "oops-mod-7-qa",
    "subject": "oops",
    "topicId": "oops-mod-7",
    "topic": "Compile-Time vs Runtime Polymorphism & vtables",
    "section": "OOPs Module 7 · Interview Q&A",
    "title": "Polymorphism & vtables — High-Yield Interview Q&A",
    "content": "Q: Why cannot two methods in Java or C++ differ solely by return type?\nA: Because callers often ignore return values (`foo(x);`), leaving the compiler with no unambiguous signature to choose at the call site.\n\nQ: What happens when a subclass declares a `static` method with the same signature as its parent?\nA: That is method hiding rather than overriding: whichever reference type you invoke on at compile time determines which `static` method runs.\n\nQ: What is object slicing in C++?\nA: Passing a derived object by value into a `Base` parameter copies only the `Base` portion and updates the `vptr` to `Base`, discarding derived fields and overrides.",
    "keyConcepts": [
      "overload return type restriction",
      "static method hiding",
      "cpp object slicing"
    ],
    "interviewQuestions": [
      "Explain how vptr and vtable implement runtime polymorphism in memory.",
      "Why must polymorphic C++ base classes have a virtual destructor?",
      "What is object slicing and how does passing by reference/pointer prevent it?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "oops-mod-8-core",
    "subject": "oops",
    "topicId": "oops-mod-8",
    "topic": "Abstraction: Abstract Classes vs Interfaces",
    "section": "OOPs Module 8",
    "title": "Abstraction: Abstract Classes vs Interfaces",
    "content": "Abstraction defines clean capability boundaries so consumers depend on stable contracts rather than volatile concrete classes. OOP provides two primary abstraction constructs—abstract classes and interfaces—each suited to distinct modeling relationships.\n\nKey Points:\n• Abstract classes share common state, constructors, and partial implementation across closely related `IS-A` subtypes.\n• Interfaces define capability contracts (`Comparable`, `Serializable`, `PaymentGateway`) that any unrelated class hierarchy can adopt via multiple implementation.\n• Modern Java `default` methods evolve interfaces safely, while Single Abstract Method (functional) interfaces power concise lambda expressions.",
    "keyConcepts": [
      "abstraction",
      "abstract class",
      "interface",
      "default methods",
      "functional interface",
      "pure virtual function",
      "diamond conflict"
    ],
    "interviewQuestions": [],
    "sourceId": "oracle-java-docs"
  },
  {
    "id": "oops-mod-8-compare",
    "subject": "oops",
    "topicId": "oops-mod-8",
    "topic": "Abstraction: Abstract Classes vs Interfaces",
    "section": "OOPs Module 8 · Trade-offs",
    "title": "Abstract Class vs Interface & Skeletal Implementation Mixin",
    "content": "Abstract classes own mutable instance fields and constructor invariants, yet restrict implementers to single inheritance; Interfaces enable multiple-type polymorphism and plugin wiring, though they hold only constants (`public static final`) rather than instance state. Pairing an Interface with an optional `Abstract...` skeletal class (like `List` + `AbstractList`) gives callers both flexibility and reuse.",
    "keyConcepts": [
      "abstract class vs interface",
      "skeletal implementation",
      "sam functional interface"
    ],
    "interviewQuestions": [],
    "sourceId": "oracle-java-docs"
  },
  {
    "id": "oops-mod-8-qa",
    "subject": "oops",
    "topicId": "oops-mod-8",
    "topic": "Abstraction: Abstract Classes vs Interfaces",
    "section": "OOPs Module 8 · Interview Q&A",
    "title": "Abstract Classes vs Interfaces — High-Yield Interview Q&A",
    "content": "Q: If Java 8+ interfaces support `default` concrete methods, why do abstract classes still exist?\nA: Interfaces still cannot hold mutable instance state (`private` non-static fields) or constructors, so only abstract classes can manage shared state invariants across subclasses.\n\nQ: Can an abstract class exist with zero abstract methods?\nA: Yes—marking a class `abstract` prevents direct instantiation (`new Base()`) even when every helper method already has a default body.\n\nQ: Why does Effective Java recommend preferring interfaces over abstract classes for public APIs?\nA: Existing classes can implement a new interface anytime without rewriting their single inheritance chain, making interfaces ideal for mixins and test doubles.",
    "keyConcepts": [
      "abstract class vs default interface",
      "abstract class no abstract methods",
      "prefer interfaces to abstract classes"
    ],
    "interviewQuestions": [
      "Compare Abstract Class vs Interface in modern Java / C++.",
      "Why do interfaces still lack mutable instance state even after Java 8 default methods?",
      "What is a skeletal implementation class and where does the JDK use it?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "oops-mod-9-core",
    "subject": "oops",
    "topicId": "oops-mod-9",
    "topic": "Generics, Type Bounds & Object Equality Contracts",
    "section": "OOPs Module 9",
    "title": "Generics, Type Bounds & Object Equality Contracts",
    "content": "Generics let classes and algorithms operate across multiple types while catching type mismatches at compile time instead of failing with runtime casts. Correct container behavior also relies on honoring `equals()`, `hashCode()`, and `Comparable` consistency contracts.\n\nKey Points:\n• Java Generics use Type Erasure (one bytecode class, erasing bounds at runtime), whereas C++ Templates generate specialized machine code per concrete type.\n• Because generic types are invariant (`List<Dog>` is not a `List<Animal>`), follow PECS: Producer Extends (`? extends T`) for reads and Consumer Super (`? super T`) for writes.\n• Every time you override `equals()`, you must override `hashCode()` so equal objects always produce identical hash bucket values.",
    "keyConcepts": [
      "generics",
      "type erasure",
      "templates monomorphization",
      "pecs variance",
      "equals hashcode contract",
      "comparable vs comparator"
    ],
    "interviewQuestions": [],
    "sourceId": "effective-java-3e"
  },
  {
    "id": "oops-mod-9-compare",
    "subject": "oops",
    "topicId": "oops-mod-9",
    "topic": "Generics, Type Bounds & Object Equality Contracts",
    "section": "OOPs Module 9 · Trade-offs",
    "title": "Type Erasure (Java) vs Monomorphization (C++) & Comparable vs Comparator",
    "content": "Type Erasure keeps compiled binaries small and backward-compatible with legacy raw types, at the cost of boxing primitives (`Integer`) and losing `<T>` metadata at runtime; C++ Monomorphization supports value primitives cleanly with zero boxing overhead, though instantiating many types inflates binary size. `Comparable` defines one natural order on the class itself, whereas `Comparator` lets callers pass external orderings flexibly.",
    "keyConcepts": [
      "type erasure vs monomorphization",
      "comparable vs comparator",
      "covariance contravariance invariance"
    ],
    "interviewQuestions": [],
    "sourceId": "effective-java-3e"
  },
  {
    "id": "oops-mod-9-qa",
    "subject": "oops",
    "topicId": "oops-mod-9",
    "topic": "Generics, Type Bounds & Object Equality Contracts",
    "section": "OOPs Module 9 · Interview Q&A",
    "title": "Generics & Equality Contracts — High-Yield Interview Q&A",
    "content": "Q: Why does Java forbid `new ArrayList<Animal>()` from accepting a `List<Dog>` reference?\nA: Lists are invariant to preserve heap safety: if a `List<Dog>` were treated as `List<Animal>`, inserting a `Cat` through the `Animal` reference would corrupt the `Dog` list.\n\nQ: What breaks in a `HashMap` if you override `equals()` on a key class without overriding `hashCode()`?\nA: Two logically equal instances default to `Object.hashCode()` (memory-address based), hashing into different buckets so `map.get(equalKey)` returns `null`.\n\nQ: Explain PECS in one concrete method signature.\nA: `Collections.copy(List<? super T> dest, List<? extends T> src)` reads `T` values safely from `src` (Producer Extends) and writes them safely into `dest` (Consumer Super).",
    "keyConcepts": [
      "generic invariance safety",
      "hashmap broken hashcode",
      "pecs collections copy"
    ],
    "interviewQuestions": [
      "Explain why generics are invariant and how PECS (? extends / ? super) solves flexibility.",
      "What happens if two objects are equal() but return different hashCode() values?",
      "Contrast Java Type Erasure with C++ Templates."
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "oops-mod-10-core",
    "subject": "oops",
    "topicId": "oops-mod-10",
    "topic": "Exception Handling, Resource Safety & Defensive Design",
    "section": "OOPs Module 10",
    "title": "Exception Handling, Resource Safety & Defensive Design",
    "content": "Exceptions decouple failure detection from error recovery by unwinding the call stack until a matching handler catches the error. Clean OOP design combines scoped resource management (`try-with-resources`) with clear contracts distinguishing recoverable failures from programmer bugs.\n\nKey Points:\n• Checked exceptions model recoverable external failures (like missing files or network timeouts), while unchecked `RuntimeException` types signal broken preconditions or caller bugs.\n• `try-with-resources` (`AutoCloseable`) closes resources deterministically in reverse acquisition order and preserves `close()` failures as suppressed exceptions instead of masking the root error.\n• Validate public invariants early ('fail fast' with `Objects.requireNonNull` / `IllegalArgumentException`) and never swallow exceptions silently.",
    "keyConcepts": [
      "checked vs unchecked exceptions",
      "try with resources",
      "autocloseable",
      "suppressed exception",
      "stack unwinding",
      "fail fast",
      "defensive design"
    ],
    "interviewQuestions": [],
    "sourceId": "oracle-java-docs"
  },
  {
    "id": "oops-mod-10-compare",
    "subject": "oops",
    "topicId": "oops-mod-10",
    "topic": "Exception Handling, Resource Safety & Defensive Design",
    "section": "OOPs Module 10 · Trade-offs",
    "title": "Exceptions vs Result/Optional Return Types & Checked vs Unchecked",
    "content": "Exceptions cleanly propagate unexpected failures across deep call stacks without cluttering every return signature, though stack-trace capture adds cost if misused for routine misses; explicit `Optional` or `Result<T, Err>` values make expected edge outcomes (`notFound`) part of the normal type signature. Checked exceptions enforce handling at compile time, yet overuse creates verbose boilerplate inside stream lambdas.",
    "keyConcepts": [
      "exceptions vs optional result",
      "checked vs unchecked trade-off",
      "finally vs try-with-resources"
    ],
    "interviewQuestions": [],
    "sourceId": "oracle-java-docs"
  },
  {
    "id": "oops-mod-10-qa",
    "subject": "oops",
    "topicId": "oops-mod-10",
    "topic": "Exception Handling, Resource Safety & Defensive Design",
    "section": "OOPs Module 10 · Interview Q&A",
    "title": "Exceptions & Resource Safety — High-Yield Interview Q&A",
    "content": "Q: Why does placing `return` inside a `finally` block cause catastrophic debugging headaches?\nA: Returning inside `finally` silently discards any exception thrown inside `try` or `catch`, hiding the real failure completely.\n\nQ: How does `try-with-resources` behave better than `try-finally` if both `try` and `close()` throw?\nA: `try-with-resources` propagates the original `try` exception and attaches the `close()` exception via `addSuppressed()`, whereas manual `try-finally` overwrites and loses the primary error.\n\nQ: Why shouldn't constructors catch and ignore invalid arguments silently?\nA: Constructing a half-valid object lets invariants fail far away from the bug; failing fast in the constructor keeps errors localized and obvious.",
    "keyConcepts": [
      "finally return pitfall",
      "suppressed exceptions autocloseable",
      "fail fast invariants"
    ],
    "interviewQuestions": [
      "How does try-with-resources preserve primary exceptions compared to try-finally?",
      "When should you design a Checked vs Unchecked exception?",
      "Why is swallowing exceptions or returning from finally dangerous?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "oops-mod-11-core",
    "subject": "oops",
    "topicId": "oops-mod-11",
    "topic": "SOLID Principles (SRP, OCP, LSP, ISP, DIP)",
    "section": "OOPs Module 11",
    "title": "SOLID Principles (SRP, OCP, LSP, ISP, DIP)",
    "content": "The five SOLID principles guide how classes, interfaces, and modules depend on one another so software remains easy to extend and refactor over time. Applying them keeps business policy cleanly isolated from fragile third-party frameworks and concrete implementation changes.\n\nKey Points:\n• SRP gives each module one actor/reason to change; OCP lets new variants plug in via abstractions instead of editing central `if-else` blocks.\n• LSP ensures subtypes honor parent contracts and invariants (avoiding traps like mutable `Square extends Rectangle`), while ISP splits fat interfaces into narrow role contracts.\n• DIP reverses compile-time dependencies so high-level domain services and low-level database adapters both depend on domain-owned interfaces.",
    "keyConcepts": [
      "solid",
      "srp",
      "ocp",
      "lsp",
      "isp",
      "dip",
      "dependency injection",
      "square rectangle problem"
    ],
    "interviewQuestions": [],
    "sourceId": "martin-clean-architecture"
  },
  {
    "id": "oops-mod-11-compare",
    "subject": "oops",
    "topicId": "oops-mod-11",
    "topic": "SOLID Principles (SRP, OCP, LSP, ISP, DIP)",
    "section": "OOPs Module 11 · Trade-offs",
    "title": "Dependency Inversion (DIP) vs Dependency Injection (DI) & Pragmatic SOLID",
    "content": "DIP is the architectural rule that policy must depend on abstractions rather than details, while DI is the runtime plumbing (constructor args or IoC container) that supplies concrete implementations; you can do DI without true DIP if you inject concrete classes. Similarly, applying OCP/ISP blindly to trivial stable helpers introduces pointless interface boilerplate instead of clarity.",
    "keyConcepts": [
      "dip vs dependency injection",
      "over-engineering solid",
      "isp vs lsp coupling"
    ],
    "interviewQuestions": [],
    "sourceId": "martin-clean-architecture"
  },
  {
    "id": "oops-mod-11-qa",
    "subject": "oops",
    "topicId": "oops-mod-11",
    "topic": "SOLID Principles (SRP, OCP, LSP, ISP, DIP)",
    "section": "OOPs Module 11 · Interview Q&A",
    "title": "SOLID Principles — High-Yield Interview Q&A",
    "content": "Q: Why does inheriting mutable `Square` from mutable `Rectangle` violate Liskov Substitution (LSP)?\nA: Callers of `Rectangle` expect `setWidth(5); setHeight(4)` to yield area `20`, whereas a `Square` enforcing `width == height` mutates width to `4` and returns `16`, breaking base postconditions.\n\nQ: If a `BasicPrinter` throws `UnsupportedOperationException` on `scan()` from a `MultiFunctionDevice` interface, which SOLID principles fail?\nA: ISP fails because the fat interface forces unwanted methods, and LSP fails because callers cannot safely invoke `scan()` on an arbitrary `MultiFunctionDevice`.\n\nQ: Who should own the `OrderRepository` interface under DIP?\nA: The domain/application layer owns the interface, and the SQL/JPA module implements it—keeping business rules independent of database vendors.",
    "keyConcepts": [
      "square rectangle lsp violation",
      "unsupportedoperationexception isp lsp",
      "repository interface ownership dip"
    ],
    "interviewQuestions": [
      "Explain why Square extending Rectangle violates LSP.",
      "Differentiate between Dependency Inversion and Dependency Injection.",
      "How do ISP and LSP complement each other?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "oops-mod-12-core",
    "subject": "oops",
    "topicId": "oops-mod-12",
    "topic": "Creational Design Patterns (Singleton, Factory, Builder)",
    "section": "OOPs Module 12",
    "title": "Creational Design Patterns (Singleton, Factory, Builder)",
    "content": "Creational design patterns abstract how objects are instantiated so callers depend on contracts rather than hardcoded `new` constructors. They solve thread-safe single-instance lifecycle control, polymorphic object creation, and readable assembly of complex immutable objects.\n\nKey Points:\n• Singleton restricts instantiation to one instance; in Java prefer an `enum` Singleton, Bill Pugh static holder, or DI singleton scope—and always add `volatile` if using Double-Checked Locking.\n• Factory Method returns one abstract product polymorphically, whereas Abstract Factory constructs compatible suites of related products.\n• Builder replaces messy telescoping constructors and validates invariants in `build()` before returning an immutable object.",
    "keyConcepts": [
      "creational patterns",
      "singleton",
      "double checked locking volatile",
      "enum singleton",
      "factory method",
      "abstract factory",
      "builder pattern",
      "prototype"
    ],
    "interviewQuestions": [],
    "sourceId": "gof-design-patterns"
  },
  {
    "id": "oops-mod-12-compare",
    "subject": "oops",
    "topicId": "oops-mod-12",
    "topic": "Creational Design Patterns (Singleton, Factory, Builder)",
    "section": "OOPs Module 12 · Trade-offs",
    "title": "Factory Method vs Abstract Factory vs Builder & Global Singleton vs DI Scope",
    "content": "Factory Method builds a single polymorphic product variant, Abstract Factory enforces consistency across multi-product families (`DarkButton` + `DarkDialog`), and Builder constructs one complex object step by step across many optional fields. Meanwhile, Spring/DI-managed singletons give single-instance semantics with explicit constructor injection and clean test mocking—avoiding the hidden global state of static `Singleton.getInstance()`.",
    "keyConcepts": [
      "factory method vs abstract factory",
      "builder vs telescoping constructors",
      "static singleton vs di singleton"
    ],
    "interviewQuestions": [],
    "sourceId": "gof-design-patterns"
  },
  {
    "id": "oops-mod-12-qa",
    "subject": "oops",
    "topicId": "oops-mod-12",
    "topic": "Creational Design Patterns (Singleton, Factory, Builder)",
    "section": "OOPs Module 12 · Interview Q&A",
    "title": "Creational Patterns — High-Yield Interview Q&A",
    "content": "Q: Why does Double-Checked Locking Singleton fail silently without `volatile`?\nA: Compiler or CPU instruction reordering can publish the non-null object reference before the constructor writes all fields, letting a second thread read half-initialized state.\n\nQ: Why does Effective Java call a single-element `enum` the cleanest Java Singleton?\nA: Enum construction is guaranteed thread-safe by the JVM and cannot be broken by reflection attacks or deserialization creating duplicate instances.\n\nQ: When does Prototype beat calling `new`?\nA: When creating an object requires expensive setup (parsing config or heavy initialization), cloning a pre-configured template is dramatically faster (provided mutable fields are deep-copied).",
    "keyConcepts": [
      "dcl volatile reordering",
      "enum singleton serialization safety",
      "prototype shallow clone trap"
    ],
    "interviewQuestions": [
      "Why is volatile mandatory in Double-Checked Locking Singleton?",
      "Compare Factory Method, Abstract Factory, and Builder.",
      "Why is static Singleton.getInstance() often avoided in testable architectures?"
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "oops-mod-13-core",
    "subject": "oops",
    "topicId": "oops-mod-13",
    "topic": "Structural Design Patterns (Adapter, Decorator, Proxy, Facade)",
    "section": "OOPs Module 13",
    "title": "Structural Design Patterns (Adapter, Decorator, Proxy, Facade)",
    "content": "Structural patterns assemble classes and objects into larger compositions while keeping public boundaries clean and decoupled. Wrapper patterns like Adapter, Decorator, and Proxy look similar in code, yet solve fundamentally different architectural problems.\n\nKey Points:\n• Adapter translates an incompatible third-party or legacy interface into the contract clients already expect.\n• Decorator implements the same interface as the wrapped object to stack orthogonal runtime behaviors (`BufferedInputStream`, `RetryClient`) without subclass explosion.\n• Proxy shares the target interface to gate access, cache responses, or lazy-load heavy objects, whereas Facade simplifies a multi-class subsystem behind one clean entry API.",
    "keyConcepts": [
      "structural patterns",
      "adapter",
      "decorator",
      "proxy",
      "facade",
      "bridge",
      "composite",
      "flyweight"
    ],
    "interviewQuestions": [],
    "sourceId": "gof-design-patterns"
  },
  {
    "id": "oops-mod-13-compare",
    "subject": "oops",
    "topicId": "oops-mod-13",
    "topic": "Structural Design Patterns (Adapter, Decorator, Proxy, Facade)",
    "section": "OOPs Module 13 · Trade-offs",
    "title": "Adapter vs Decorator vs Proxy & Bridge vs Composite",
    "content": "Adapter changes the interface shape between caller and adaptee; Decorator preserves the interface to add stackable composable behaviors dynamically; Proxy preserves the interface specifically to manage access, caching, or cross-cutting AOP concerns like Spring `@Transactional`. Meanwhile, Bridge decouples two independent hierarchies upfront (`Shape` x `Renderer`), while Composite models recursive part-whole trees (`Folder`/`File`).",
    "keyConcepts": [
      "adapter vs decorator vs proxy",
      "spring aop dynamic proxy",
      "bridge vs decorator",
      "facade god object"
    ],
    "interviewQuestions": [],
    "sourceId": "gof-design-patterns"
  },
  {
    "id": "oops-mod-13-qa",
    "subject": "oops",
    "topicId": "oops-mod-13",
    "topic": "Structural Design Patterns (Adapter, Decorator, Proxy, Facade)",
    "section": "OOPs Module 13 · Interview Q&A",
    "title": "Structural Patterns — High-Yield Interview Q&A",
    "content": "Q: Differentiate between Adapter, Decorator, and Proxy in one sentence each.\nA: Adapter makes incompatible interfaces work together, Decorator dynamically stacks extra behavior under the same interface, and Proxy intercepts access to control caching, auth, or lazy loading.\n\nQ: Why does calling `this.saveWithTx()` inside a Spring `@Service` skip `@Transactional`?\nA: Spring `@Transactional` runs on the outer Proxy wrapper, so internal self-invocation via `this` bypasses the proxy interceptor directly to the raw bean.\n\nQ: How does Flyweight cut memory when rendering millions of objects?\nA: It shares immutable intrinsic state (font glyphs, tree meshes) across objects while passing unique coordinates extrinsically at draw time.",
    "keyConcepts": [
      "adapter decorator proxy summary",
      "spring proxy self invocation",
      "flyweight intrinsic extrinsic"
    ],
    "interviewQuestions": [
      "How do Adapter, Decorator, and Proxy differ despite all using composition wrappers?",
      "Explain why internal self-calls bypass Spring AOP proxies.",
      "Give a practical production example of Decorator and Flyweight."
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "oops-mod-14-core",
    "subject": "oops",
    "topicId": "oops-mod-14",
    "topic": "Behavioral Design Patterns (Strategy, Observer, Command, State)",
    "section": "OOPs Module 14",
    "title": "Behavioral Design Patterns (Strategy, Observer, Command, State)",
    "content": "Behavioral design patterns organize runtime algorithms, state transitions, and event notifications cleanly between collaborating objects. Replacing sprawling conditional branches with behavioral interfaces keeps workflows extensible and easy to test.\n\nKey Points:\n• Strategy swaps interchangeable algorithms (pricing rules, sorting, rate limiting) via composition—expressible inline with lambdas when single-method.\n• Observer notifies subscribed listeners on state changes, requiring disciplined unsubscription to avoid the Lapsed Listener memory leak (and snapshot iteration to avoid callback deadlocks).\n• Command encapsulates requests as objects for undo/redo queues, while State modularizes lifecycle transitions instead of scattering status enums everywhere.",
    "keyConcepts": [
      "behavioral patterns",
      "strategy",
      "observer",
      "command",
      "state",
      "template method",
      "chain of responsibility",
      "lapsed listener"
    ],
    "interviewQuestions": [],
    "sourceId": "gof-design-patterns"
  },
  {
    "id": "oops-mod-14-compare",
    "subject": "oops",
    "topicId": "oops-mod-14",
    "topic": "Behavioral Design Patterns (Strategy, Observer, Command, State)",
    "section": "OOPs Module 14 · Trade-offs",
    "title": "Strategy vs State & Template Method vs Strategy & Observer vs Pub/Sub",
    "content": "Strategy algorithms are unaware of one another and chosen explicitly by clients, whereas State classes represent interconnected finite-state transitions triggered by events. Template Method locks step order in a parent class using inheritance hooks, while Strategy delegates the whole algorithm via composition. Observer pushes directly from subject to subscribers in-process, whereas Pub/Sub decouples publishers and consumers via an intermediate broker.",
    "keyConcepts": [
      "strategy vs state",
      "template method vs strategy",
      "observer vs pub sub",
      "chain of responsibility vs decorator"
    ],
    "interviewQuestions": [],
    "sourceId": "gof-design-patterns"
  },
  {
    "id": "oops-mod-14-qa",
    "subject": "oops",
    "topicId": "oops-mod-14",
    "topic": "Behavioral Design Patterns (Strategy, Observer, Command, State)",
    "section": "OOPs Module 14 · Interview Q&A",
    "title": "Behavioral Patterns — High-Yield Interview Q&A",
    "content": "Q: What happens if an Observer Subject holds its mutex while calling listener callbacks?\nA: An external listener might acquire another lock or spawn a thread calling back into the Subject, causing deadlock—so snapshot listeners under the lock, then notify outside the lock.\n\nQ: How do Command and Memento collaborate to support Undo in a complex editor?\nA: Command tracks the sequence of user actions, while Memento snapshots opaque prior state before execution when reversing an action mathematically is difficult.\n\nQ: Which behavioral pattern best models Express/Spring HTTP middleware filter pipelines?\nA: Chain of Responsibility—each handler validates auth or rate limits and either responds early or delegates to `next.handle(request)`.",
    "keyConcepts": [
      "observer lock snapshot deadlock",
      "command memento undo",
      "chain of responsibility middleware"
    ],
    "interviewQuestions": [
      "How do Strategy and State differ if their UML diagrams look identical?",
      "What causes the Lapsed Listener leak and callback deadlocks in Observer?",
      "Compare Template Method vs Strategy."
    ],
    "sourceId": "prepai-curated-interview-bank"
  },
  {
    "id": "oops-mod-15-core",
    "subject": "oops",
    "topicId": "oops-mod-15",
    "topic": "Object-Oriented Low-Level Design (LLD) & Concurrency Safety",
    "section": "OOPs Module 15",
    "title": "Object-Oriented Low-Level Design (LLD) & Concurrency Safety",
    "content": "Low-Level Design interviews test how well you turn open-ended product prompts into clean, extensible class models with explicit APIs and solid edge-case handling. Production-grade LLD goes beyond UML boxes by guarding multi-step state invariants safely under concurrent requests.\n\nKey Points:\n• Start by clarifying actors, core entities, API contracts, and concurrency assumptions—follow DRY, KISS, YAGNI, Law of Demeter, and 'Tell, Don't Ask'.\n• Model clear strategies (`SpotAllocationStrategy`, `RateLimiter`, `SplitStrategy`) at genuine variation seams and use `BigDecimal` or integer minor units for money.\n• Protect concurrent operations (seat booking, LRU cache, account transfers) via fine-grained per-entity locks, TTL state transitions, deterministic lock ordering, and safe publication.",
    "keyConcepts": [
      "lld",
      "machine coding",
      "law of demeter",
      "tell dont ask",
      "yagni",
      "fine grained locking",
      "deadlock ordering",
      "bigdecimal currency"
    ],
    "interviewQuestions": [],
    "sourceId": "martin-clean-architecture"
  },
  {
    "id": "oops-mod-15-compare",
    "subject": "oops",
    "topicId": "oops-mod-15",
    "topic": "Object-Oriented Low-Level Design (LLD) & Concurrency Safety",
    "section": "OOPs Module 15 · Trade-offs",
    "title": "Coarse Service Synchronization vs Fine-Grained Entity Locks & Anemic vs Rich Entities",
    "content": "Putting `synchronized` on `BookingService.book()` serializes unrelated shows globally and bottlenecks throughput; per-seat/per-show fine-grained locking (or `ConcurrentHashMap` striping) preserves correctness only where contention actually intersects. Rich domain objects keep invariants next to their state ('Tell, Don't Ask'), whereas thin entities paired with procedural `Manager` services leak business logic everywhere.",
    "keyConcepts": [
      "coarse vs fine grained locks",
      "rich vs anemic domain model",
      "optimistic vs pessimistic locking lld"
    ],
    "interviewQuestions": [],
    "sourceId": "martin-clean-architecture"
  },
  {
    "id": "oops-mod-15-qa",
    "subject": "oops",
    "topicId": "oops-mod-15",
    "topic": "Object-Oriented Low-Level Design (LLD) & Concurrency Safety",
    "section": "OOPs Module 15 · Interview Q&A",
    "title": "Low-Level Design & Concurrency — High-Yield Interview Q&A",
    "content": "Q: In a Ticket Booking LLD (BookMyShow), how do you prevent two concurrent users from buying the same seat without locking the entire theater?\nA: Model seats with `AVAILABLE -> LOCKED (expiresAt) -> BOOKED` transitions synchronized per show/seat ID so payment timeouts automatically release locks while unrelated shows book in parallel.\n\nQ: How do you prevent deadlock during concurrent `transfer(accountA, accountB, amount)` calls?\nA: Acquire account locks in a consistent canonical order (always lock smaller `accountId` before larger `accountId`) to eliminate circular wait.\n\nQ: Why shouldn't LLD financial designs store balances in `double`?\nA: Binary floating point introduces representation rounding drift; always use `BigDecimal` or integer minor units like cents/paise.",
    "keyConcepts": [
      "seat booking ttl lock lld",
      "deadlock lock ordering",
      "financial bigdecimal cents"
    ],
    "interviewQuestions": [
      "Walk through designing a thread-safe Parking Lot or Ticket Booking system.",
      "How do you avoid deadlocks when locking two accounts during a transfer?",
      "Explain the Law of Demeter and 'Tell, Don't Ask' with an LLD example."
    ],
    "sourceId": "prepai-curated-interview-bank"
  }
];
