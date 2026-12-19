// Curated 20 Granular Operating Systems Modules for Job Preparation
export const osModules = [
  {
    "id": "os-mod-1",
    "title": "Operating System Basics & Architecture",
    "levelTier": "beginner",
    "durationMinutes": 12,
    "sourceId": "ostep",
    "overview": "Core responsibilities of an OS (resource manager and hardware abstraction), user mode vs kernel mode privilege separation, interrupts vs traps, and monolithic vs microkernel vs hybrid architectures.",
    "diagram": "[User Applications] -> [Standard Library / POSIX API] -> [Mode Switch: User -> Kernel] -> [Kernel Subsystems: Process, Memory, VFS, I/O] -> [Hardware]",
    "keyPoints": [
      "Dual-mode execution isolates untrusted applications (user mode) from privileged hardware operations (kernel mode) so one buggy app cannot crash the machine.",
      "A hardware timer interrupt guarantees the OS regains CPU control even if a user program enters an infinite loop.",
      "Monolithic kernels (Linux) run core subsystems in kernel space for speed; microkernels (QNX, seL4) isolate drivers in user space for fault containment at the cost of extra IPC."
    ]
  },
  {
    "id": "os-mod-2",
    "title": "System Calls & Process API",
    "levelTier": "beginner",
    "durationMinutes": 15,
    "sourceId": "linux-man-pages",
    "overview": "How user-space programs request kernel services safely, library wrappers vs raw syscalls (printf vs write), process creation with fork() and exec(), waitpid() reaping, Copy-on-Write (COW), and mmap().",
    "diagram": "[User App: fork() / read()] -> [libc Wrapper] -> [Syscall Trap (User -> Kernel)] -> [Kernel Handler] -> [Return to User Space]",
    "keyPoints": [
      "Buffered library calls like printf() batch data in user space before calling write() to avoid expensive user-kernel mode transitions on every byte.",
      "fork() duplicates the process and returns 0 to the child and the child's PID to the parent; exec() replaces the current address space with a new program.",
      "Copy-on-Write (COW) lets parent and child share physical pages read-only after fork(), copying a page only when either process writes to it."
    ]
  },
  {
    "id": "os-mod-3",
    "title": "Processes & Process States",
    "levelTier": "beginner",
    "durationMinutes": 12,
    "sourceId": "silberschatz-osc-10e",
    "overview": "Program vs process, virtual memory layout (Text, Data, BSS, Heap, Stack), the 5-state lifecycle (New, Ready, Running, Waiting/Blocked, Terminated), Zombie vs Orphan processes, and Linux process states.",
    "diagram": "[New] -> (Admitted) -> [Ready] <--(Timer Preemption)-- [Running] -> (Exit) -> [Terminated]\n                         ^                               |\n                         |---- (I/O or Event Ready) -- [Waiting/Blocked]",
    "keyPoints": [
      "Running -> Waiting is voluntary (blocking on disk/network I/O or a lock), whereas Running -> Ready is involuntary (timer quantum expiry or higher-priority preemption).",
      "A Zombie process has exited but keeps a process table entry until its parent calls wait()/waitpid(); kill -9 cannot kill an already-dead zombie.",
      "An Orphan process is still running after its parent dies and is automatically adopted by PID 1 (init/systemd), which reaps it when it exits."
    ]
  },
  {
    "id": "os-mod-4",
    "title": "Process Control Block (PCB) & Context Switching",
    "levelTier": "beginner",
    "durationMinutes": 12,
    "sourceId": "silberschatz-osc-10e",
    "overview": "What the kernel tracks per process in the PCB (Linux task_struct), the context switch lifecycle, direct vs indirect overhead (CPU cache and TLB misses), and why thread switches outperform process switches.",
    "diagram": "[Process P1 Running] -> [Save Registers & PC to PCB1] -> [Scheduler Picks P2] -> [Switch Address Space if Process] -> [Restore PCB2 State] -> [P2 Running]",
    "keyPoints": [
      "A PCB stores PID, state, Program Counter, CPU registers, memory mapping pointer, open file descriptor table, and scheduling metadata.",
      "Context switching does zero useful application work; its largest hidden cost is cold CPU caches and TLB misses when switching address spaces.",
      "Switching between two threads of the same process is much faster because they share the same virtual address space and page tables."
    ]
  },
  {
    "id": "os-mod-5",
    "title": "Threads & Multithreading",
    "levelTier": "beginner",
    "durationMinutes": 15,
    "sourceId": "ostep",
    "overview": "Shared vs thread-private resources, User-Level Threads vs Kernel-Level Threads, 1:1 / N:1 / M:N threading models (POSIX threads vs Go goroutines), thread pools, concurrency vs parallelism, and false sharing.",
    "diagram": "[Process Address Space]\n├── Shared: Code, Globals (Data/BSS), Heap, Open File Descriptors\n└── Per-Thread Private: Thread ID, Program Counter, Registers, Call Stack, Thread-Local Storage",
    "keyPoints": [
      "Sibling threads share heap, globals, code, and open FDs, but each thread must have its own call stack, registers, and Program Counter.",
      "In pure User-Level Threads (N:1), one blocking syscall blocks the whole process and threads cannot run across multiple CPU cores; modern OSes use 1:1 kernel threads or M:N schedulers (e.g., Go).",
      "Thread pools bound memory usage and amortize thread creation overhead, while false sharing happens when threads on different cores mutate unrelated variables on the same CPU cache line."
    ]
  },
  {
    "id": "os-mod-6",
    "title": "Inter-Process Communication (IPC)",
    "levelTier": "beginner",
    "durationMinutes": 14,
    "sourceId": "linux-man-pages",
    "overview": "Cross-process communication channels: Shared Memory, Anonymous Pipes, Named Pipes (FIFOs), Message Queues, UNIX Domain Sockets vs TCP loopback, and POSIX Signals (SIGTERM, SIGKILL, SIGPIPE).",
    "diagram": "[Shared Memory]: Process A <-> Physical RAM <-> Process B (Zero kernel copy after setup; needs explicit locks)\n[Pipe / Socket]: Process A -> write() -> Kernel Buffer -> read() -> Process B (Kernel-synchronized)",
    "keyPoints": [
      "Shared memory is the fastest IPC because data moves directly in RAM without kernel copying, but requires explicit synchronization (mutexes/semaphores).",
      "Anonymous pipes work only between related processes (parent-child); named pipes (FIFOs) allow unrelated processes to communicate via a filesystem path.",
      "UNIX domain sockets (AF_UNIX) skip TCP/IP routing and checksums, making local IPC roughly twice as fast as 127.0.0.1 TCP; SIGKILL (9) cannot be caught or ignored unlike SIGTERM (15)."
    ]
  },
  {
    "id": "os-mod-7",
    "title": "CPU Scheduling Fundamentals",
    "levelTier": "intermediate",
    "durationMinutes": 12,
    "sourceId": "silberschatz-osc-10e",
    "overview": "CPU Scheduler vs Dispatcher, preemptive vs non-preemptive scheduling, evaluation metrics (Turnaround Time, Waiting Time, Response Time, Throughput), CPU-bound vs I/O-bound workloads, and the Convoy Effect.",
    "diagram": "• Turnaround Time (TAT) = Completion Time - Arrival Time\n• Waiting Time (WT) = Turnaround Time - Burst Time\n• Response Time (RT) = First CPU Run - Arrival Time",
    "keyPoints": [
      "The scheduler chooses which Ready process runs next; the dispatcher performs the context switch, mode switch, and jump to the process's instruction pointer.",
      "Throughput and Turnaround Time measure batch efficiency, whereas Response Time governs interactive responsiveness.",
      "The Convoy Effect occurs in non-preemptive FCFS when short I/O-bound tasks stall behind one long CPU-bound task, hurting both response time and device utilization."
    ]
  },
  {
    "id": "os-mod-8",
    "title": "CPU Scheduling Algorithms",
    "levelTier": "intermediate",
    "durationMinutes": 15,
    "sourceId": "ostep",
    "overview": "FCFS, SJF & SRTF (optimality and burst estimation), Round Robin (time quantum tuning), Priority Scheduling (starvation & aging), Multilevel Feedback Queue (MLFQ), and Linux CFS (vruntime).",
    "diagram": "[MLFQ]: High-Priority Queue (short quantum, interactive I/O) -> Medium Queue -> Low-Priority Queue (long quantum, CPU batch) + Periodic Priority Boost",
    "keyPoints": [
      "SRTF (preemptive SJF) minimizes average waiting time, but real OSes cannot know future CPU burst lengths without heuristics.",
      "Round Robin balances fairness and response time: too small a quantum wastes CPU on context switches; too large a quantum degrades into FCFS.",
      "MLFQ adapts without prior burst knowledge by keeping I/O-yielding tasks high and demoting CPU hogs, using periodic priority boosts (aging) to prevent starvation; Linux CFS tracks fair CPU share via vruntime."
    ]
  },
  {
    "id": "os-mod-9",
    "title": "Concurrency & Synchronization Primitives",
    "levelTier": "intermediate",
    "durationMinutes": 15,
    "sourceId": "ostep",
    "overview": "Race conditions in read-modify-write operations, hardware atomics (Test-and-Set, Compare-and-Swap / CAS), the ABA problem, memory visibility & reordering (volatile vs atomic), and spinlocks vs sleeping locks.",
    "diagram": "[Thread 1: load -> add -> store]  <-- Interleaved -->  [Thread 2: load -> add -> store]  => Lost Update\n[Fix]: Atomic CAS / Mutex serializes read-modify-write",
    "keyPoints": [
      "Operations like counter++ compile into separate load, increment, and store instructions, causing lost updates unless guarded by locks or atomic primitives.",
      "Compare-and-Swap (CAS) updates memory only if it still matches an expected value, enabling lock-free algorithms—though naive CAS can miss intermediate changes (the ABA problem).",
      "volatile prevents compiler caching in registers but does not guarantee atomicity or cross-core ordering; use std::atomic / synchronized / mutexes for thread safety."
    ]
  },
  {
    "id": "os-mod-10",
    "title": "Critical Section Problem",
    "levelTier": "intermediate",
    "durationMinutes": 14,
    "sourceId": "silberschatz-osc-10e",
    "overview": "Critical section requirements (Mutual Exclusion, Progress, Bounded Waiting), busy-waiting vs blocking, Peterson's algorithm and why out-of-order CPUs break naive flag protocols, livelock, and lock-free trade-offs.",
    "diagram": "[Entry Section] -> [Critical Section (Shared State)] -> [Exit Section] -> [Remainder Section]",
    "keyPoints": [
      "Any valid critical section solution must satisfy Mutual Exclusion (at most one thread inside), Progress (no indefinite delay when free), and Bounded Waiting (no starvation).",
      "Peterson's algorithm solves 2-thread mutual exclusion in theory, but modern compilers and multi-core CPUs reorder loads/stores unless explicit memory fences or sequential atomics are used.",
      "Lock-free algorithms guarantee system-wide progress via CAS retries, avoiding lock contention deadlocks at the cost of higher design complexity and potential retry overhead."
    ]
  },
  {
    "id": "os-mod-11",
    "title": "Mutexes, Semaphores & Condition Variables",
    "levelTier": "intermediate",
    "durationMinutes": 16,
    "sourceId": "ostep",
    "overview": "Mutex ownership vs Semaphore signaling, Binary vs Counting semaphores, Producer-Consumer & Readers-Writers patterns, Condition Variables (while vs if for spurious wakeups), Priority Inversion & Inheritance, and Linux Futex.",
    "diagram": "[Mutex]: Owner thread locks -> accesses resource -> same owner unlocks\n[Counting Semaphore]: Pool of N resources -> wait() decrements (blocks at 0), signal() increments\n[CondVar]: lock(m) -> while (!ready) wait(cv, m) -> unlock(m)",
    "keyPoints": [
      "A Mutex enforces ownership (only the locking thread may unlock it), whereas a Semaphore is a counter-based signaling mechanism with no owner.",
      "Always wrap condition variable waits in a `while (!condition)` loop—never an `if`—to guard against spurious wakeups and another thread consuming the state first.",
      "Priority Inversion stalls a high-priority thread waiting on a low-priority lock holder preempted by medium-priority work; Priority Inheritance temporarily boosts the holder's priority."
    ]
  },
  {
    "id": "os-mod-12",
    "title": "Deadlocks & Resource Allocation",
    "levelTier": "intermediate",
    "durationMinutes": 13,
    "sourceId": "silberschatz-osc-10e",
    "overview": "Deadlock definition, the 4 Coffman conditions, Resource Allocation Graphs (single-instance vs multi-instance cycles), Deadlock vs Livelock vs Starvation, and real-world multi-lock deadlocks.",
    "diagram": "[T1 holds Lock A, waits for Lock B]  <-->  [T2 holds Lock B, waits for Lock A]\nSingle-instance RAG: Cycle <=> Deadlock | Multi-instance RAG: Cycle => Possible Deadlock",
    "keyPoints": [
      "All four Coffman conditions—Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait—must hold simultaneously for a deadlock to occur.",
      "In a Resource Allocation Graph, a cycle guarantees deadlock when every resource has 1 instance, but is only a necessary (not sufficient) warning for multi-instance resources.",
      "Deadlocked threads block at 0% CPU; livelocked threads keep retrying/reacting at high CPU without making progress; starved threads remain runnable but never get scheduled."
    ]
  },
  {
    "id": "os-mod-13",
    "title": "Deadlock Prevention, Avoidance & Detection",
    "levelTier": "intermediate",
    "durationMinutes": 14,
    "sourceId": "ostep",
    "overview": "Deadlock Prevention (breaking Coffman conditions via global lock ordering), Avoidance (Banker's Algorithm and Safe vs Unsafe states), Detection & Recovery (Wait-For Graphs, victim selection), and why OSes use the Ostrich Algorithm.",
    "diagram": "[All States] -> [Safe States (Guaranteed completion sequence)] vs [Unsafe States (Deadlock possible, not guaranteed) -> [Deadlock States]]",
    "keyPoints": [
      "The most practical deadlock prevention technique in production code is global lock ordering—always acquiring locks in a fixed ascending order to break Circular Wait.",
      "An Unsafe State is not automatically deadlocked, but the OS can no longer guarantee completion if all processes request their remaining maximum resources.",
      "Desktop and server OSes (Linux, Windows) skip Banker's Algorithm (Ostrich approach) because processes cannot declare max resource needs upfront and per-allocation checks add heavy overhead."
    ]
  },
  {
    "id": "os-mod-14",
    "title": "Memory Management & Fragmentation",
    "levelTier": "advanced",
    "durationMinutes": 13,
    "sourceId": "silberschatz-osc-10e",
    "overview": "Virtual vs physical addresses, MMU hardware bounds checking, Internal vs External Fragmentation, First-Fit / Best-Fit / Worst-Fit allocation, memory compaction, Buddy/Slab kernel allocation intuition, and segmentation faults.",
    "diagram": "[Virtual Address] -> [MMU Bounds & Mapping Check] -> [Valid? Physical Address | Invalid? SIGSEGV Fault]\n• Internal Frag: Wasted space inside fixed block\n• External Frag: Free RAM split into tiny non-contiguous holes",
    "keyPoints": [
      "Internal fragmentation wastes unused space inside an allocated fixed block (e.g., 4 KB pages); external fragmentation splits free RAM into unusable non-contiguous gaps.",
      "First-Fit is usually faster and fragments memory less severely in practice than Best-Fit, which leaves tiny slivers across the heap.",
      "Linux kernel allocators use Buddy Allocation (power-of-2 page blocks to coalesce free memory) and Slab/SLUB caches for frequently used kernel objects."
    ]
  },
  {
    "id": "os-mod-15",
    "title": "Paging & Address Translation",
    "levelTier": "advanced",
    "durationMinutes": 16,
    "sourceId": "ostep",
    "overview": "Pages vs frames, decomposing virtual addresses into page number and offset, Page Table Entry flags (Valid, Dirty, Read/Write), TLB caching & Effective Memory Access Time (EMAT), multi-level page tables, and Huge Pages.",
    "diagram": "[Virtual Addr: Page# | Offset] -> [TLB Cache] --Hit--> [Frame# | Offset]\n                                       |--Miss-> [Walk Multi-Level Page Table in RAM] -> Update TLB",
    "keyPoints": [
      "Paging divides virtual memory into pages and RAM into equal-sized frames, eliminating external fragmentation at the cost of small internal fragmentation in the last page.",
      "The TLB caches recent virtual-to-physical translations on-chip; without it, every memory access would require extra RAM lookups to walk the page table.",
      "64-bit systems use multi-level page tables so unused virtual address ranges consume zero page-table RAM, while Huge Pages (2 MB / 1 GB) boost database performance by reducing TLB misses."
    ]
  },
  {
    "id": "os-mod-16",
    "title": "Page Replacement Algorithms",
    "levelTier": "advanced",
    "durationMinutes": 15,
    "sourceId": "ostep",
    "overview": "Eviction on page faults, FIFO & Belady's Anomaly, Stack algorithms, Optimal (theoretical benchmark), LRU & tracking cost, Clock (Second-Chance) approximation, LFU pitfalls, and Global vs Local frame allocation.",
    "diagram": "[Clock Algorithm]: Circular list of frames with Reference bit\n• Ref=1 -> Clear to 0, advance hand (second chance)\n• Ref=0 -> Evict frame!",
    "keyPoints": [
      "FIFO can suffer from Belady's Anomaly (more frames causing more page faults); stack algorithms like LRU and Optimal are mathematically immune to it.",
      "Exact LRU is too costly to update on every CPU memory access, so production kernels approximate it with Clock (Second-Chance) using a single hardware Reference bit.",
      "Global replacement lets processes claim frames from a shared pool for higher throughput, whereas Local replacement isolates one process's fault spikes from others."
    ]
  },
  {
    "id": "os-mod-17",
    "title": "Virtual Memory & Thrashing",
    "levelTier": "advanced",
    "durationMinutes": 16,
    "sourceId": "ostep",
    "overview": "Demand paging, end-to-end Page Fault handling lifecycle, Dirty bit optimization, Copy-on-Write, Thrashing & the Working Set Model, Page Fault Frequency, mmap vs read/write, memory overcommit, and the Linux OOM Killer.",
    "diagram": "[Access Unmapped Page] -> [MMU Page Fault Trap] -> [Validate VMA] -> [Allocate Frame / Evict Dirty Page] -> [Load from Disk/Swap] -> [Mark PTE Valid & Restart Instruction]",
    "keyPoints": [
      "Demand paging allocates physical RAM lazily on first access; clean pages (Dirty=0) can be discarded instantly on eviction without writing to disk.",
      "Thrashing happens when active working sets exceed physical RAM, causing constant page faults and collapsing CPU utilization; the fix is suspending/swapping out processes.",
      "Linux supports memory overcommit (letting malloc/fork succeed optimistically) and invokes the OOM Killer when physical RAM and swap are truly exhausted."
    ]
  },
  {
    "id": "os-mod-18",
    "title": "File Systems & Storage Abstraction",
    "levelTier": "advanced",
    "durationMinutes": 15,
    "sourceId": "ostep",
    "overview": "UNIX Inodes vs directory entries, Hard Links vs Symbolic Links, unlink() with open file descriptors, Contiguous / Linked / Indexed allocation, Virtual File System (VFS), Journaling (ext4/XFS), and Page Cache Write-Back vs fsync().",
    "diagram": "[Directory Entry: 'app.log' -> Inode 42] -> [Inode 42: mode, size, st_nlink, block pointers] -> [Data Blocks]\n• Hard Link: extra name -> same Inode | Soft Link: new Inode -> path string",
    "keyPoints": [
      "A UNIX Inode stores metadata and block pointers—never the filename; filenames live in directory entries so multiple hard links can reference one inode.",
      "Deleting (`unlink`) a file decrements its link count, but disk blocks are freed only when `st_nlink == 0` AND no process still holds an open file descriptor to it.",
      "Journaling writes metadata intent to a write-ahead log before modifying filesystem structures for fast crash recovery; databases call `fsync()` to flush dirty page-cache buffers to durable storage."
    ]
  },
  {
    "id": "os-mod-19",
    "title": "Storage Systems, Disk Scheduling & RAID",
    "levelTier": "advanced",
    "durationMinutes": 14,
    "sourceId": "ostep",
    "overview": "HDD access latency (seek, rotational, transfer), SSTF (starvation) vs SCAN / C-SCAN / C-LOOK, why SSDs/NVMe bypass elevator algorithms for multi-queue scheduling (blk-mq), and RAID 0 / 1 / 5 / 6 / 10 trade-offs.",
    "diagram": "[HDD]: Mechanical Seek + Platter Spin -> Elevator (SCAN / C-LOOK) minimizes head travel\n[NVMe SSD]: Parallel Flash Channels -> Multi-queue (blk-mq), no seek time\n[RAID]: 0 (Stripe), 1 (Mirror), 5 (Single Parity), 10 (Stripe of Mirrors)",
    "keyPoints": [
      "For spinning HDDs, random I/O is bottlenecked by mechanical seek time and rotational latency; SSTF reduces average seek but can starve distant tracks, whereas SCAN/C-LOOK guarantee bounded service.",
      "SSDs and NVMe drives have no moving heads, so elevator algorithms are unnecessary; modern kernels use multi-queue (`blk-mq`) dispatch across CPU cores.",
      "RAID 0 offers speed with zero redundancy, RAID 1/10 trade 50% capacity for fast rebuilds and fault tolerance, and RAID 5/6 use distributed parity (with RAID 5 vulnerable to the write-hole on power loss)."
    ]
  },
  {
    "id": "os-mod-20",
    "title": "I/O Systems, Interrupts & Async I/O",
    "levelTier": "advanced",
    "durationMinutes": 15,
    "sourceId": "linux-man-pages",
    "overview": "Polling vs Interrupt-Driven I/O vs DMA, Top-Half vs Bottom-Half interrupt processing, Memory-Mapped I/O, Blocking vs Non-Blocking vs Multiplexed I/O (select/poll/epoll) vs Async I/O (io_uring), and Zero-Copy (sendfile).",
    "diagram": "[Standard read+write]: Disk -> Kernel Page Cache -> User Buffer -> Kernel Socket Buffer -> NIC (4 context switches, extra copies)\n[Zero-Copy sendfile()]: Disk -> Kernel Page Cache -> NIC via DMA (No user-space copy)",
    "keyPoints": [
      "DMA lets peripherals transfer large blocks directly to/from RAM and interrupt the CPU only once at completion, freeing the CPU from byte-by-byte copying.",
      "Linux splits interrupt handling into a fast Top Half (hardware acknowledgment) and deferred Bottom Half (SoftIRQ/workqueue) so other interrupts aren't blocked.",
      "epoll() scales to 100k+ connections in O(ready events) instead of O(N) FD scanning like select()/poll(); io_uring enables true async submission/completion ring buffers, and sendfile() avoids user-space copies."
    ]
  }
];

export const totalOsQuestionsCount = 320;
