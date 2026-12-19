// Curated 15 Granular Computer Networks Modules for Job Preparation
export const cnModules = [
  {
    "id": "cn-mod-1",
    "title": "Network Foundations, Switching & Latency",
    "levelTier": "beginner",
    "durationMinutes": 12,
    "sourceId": "kurose-ross-8e",
    "overview": "Circuit switching vs packet switching, statistical multiplexing, the four components of nodal packet delay (processing, queuing, transmission L/R, propagation d/s), bandwidth vs throughput, and round-trip time (RTT).",
    "diagram": "Total Delay = d_proc + d_queue + d_trans (L/R) + d_prop (d/s)\n[Host A] --(Packet 1, Packet 2)--> [Router Queue] --> [Router] --> [Host B]",
    "keyPoints": [
      "Packet switching shares links dynamically via statistical multiplexing (higher utilization and burst resilience), whereas circuit switching reserves dedicated resources even when silent.",
      "Transmission delay (L/R) depends on packet size and link bitrate, whereas propagation delay (d/s) depends only on physical distance and signal speed in the medium.",
      "End-to-end throughput across a multi-hop path is capped by the bottleneck link (minimum link bandwidth along the route)."
    ]
  },
  {
    "id": "cn-mod-2",
    "title": "OSI 7-Layer & TCP/IP 4-Layer Models",
    "levelTier": "beginner",
    "durationMinutes": 12,
    "sourceId": "tanenbaum-cn-6e",
    "overview": "Layered protocol architecture, the 7 OSI layers vs 4 TCP/IP layers, Protocol Data Units (Bits, Frames, Packets, Segments, Messages), header encapsulation/decapsulation, and Layer-2 switches vs Layer-3 routers vs Layer-7 proxies.",
    "diagram": "App (Message) -> Transport (Segment/Datagram) -> Network (Packet) -> Data Link (Frame) -> Physical (Bits)",
    "keyPoints": [
      "Layering isolates concerns so HTTP/DNS can evolve independently of whether data travels over Wi-Fi, fiber, or 5G.",
      "As data moves down the sender's stack, each layer wraps a header (encapsulation): Segment (L4) -> Packet (L3) -> Frame (L2); receivers strip headers bottom-up.",
      "Switches operate at Layer 2 (MAC addresses, single subnet); Routers operate at Layer 3 (IP addresses, forwarding across subnets)."
    ]
  },
  {
    "id": "cn-mod-3",
    "title": "Data Link Layer: Framing & Error Detection",
    "levelTier": "beginner",
    "durationMinutes": 14,
    "sourceId": "tanenbaum-cn-6e",
    "overview": "Framing techniques (byte stuffing, bit stuffing), single-bit parity vs Internet checksum vs Cyclic Redundancy Check (CRC) polynomial division, and reliable link ARQ protocols (Stop-and-Wait, Go-Back-N, Selective Repeat).",
    "diagram": "[Header | Payload | CRC Trailer] -> Receiver divides frame by Generator G(x): Remainder == 0 (Valid) / != 0 (Error)",
    "keyPoints": [
      "CRC uses modulo-2 polynomial division to detect all single-bit, double-bit, odd-bit, and burst errors up to the generator degree, far stronger than a simple parity bit or checksum.",
      "Stop-and-Wait leaves high-BDP links mostly idle; pipelined ARQ sends multiple frames before waiting for ACKs.",
      "Go-Back-N retransmits the lost frame and all subsequent frames (simple receiver), whereas Selective Repeat buffers out-of-order frames and retransmits only missing ones."
    ]
  },
  {
    "id": "cn-mod-4",
    "title": "MAC Addressing, Ethernet, Switches & ARP",
    "levelTier": "beginner",
    "durationMinutes": 15,
    "sourceId": "kurose-ross-8e",
    "overview": "48-bit MAC addresses vs 32-bit IP addresses, Ethernet CSMA/CD vs Wi-Fi CSMA/CA (hidden terminal RTS/CTS), self-learning Layer-2 switches vs hubs, collision vs broadcast domains, VLANs (802.1Q), and ARP resolution.",
    "diagram": "Host A (need IP_B's MAC) --(Broadcast FF:FF:FF:FF:FF:FF ARP Request)--> Switch\nHost B --(Unicast ARP Reply: MAC_B)--> Host A",
    "keyPoints": [
      "MAC addresses are flat hardware identifiers scoped to a single LAN hop (rewritten at every router); IP addresses are hierarchical routing identifiers preserved end-to-end (unless NATed).",
      "Ethernet switches isolate each port into its own collision domain (zero collisions in full-duplex) while forwarding broadcasts across the same broadcast domain unless segmented by VLANs or routers.",
      "ARP translates a known next-hop IPv4 address into its LAN MAC address via a local L2 broadcast request and unicast reply."
    ]
  },
  {
    "id": "cn-mod-5",
    "title": "Sockets, Ports & Network Address Translation (NAT)",
    "levelTier": "beginner",
    "durationMinutes": 14,
    "sourceId": "kurose-ross-8e",
    "overview": "Sockets as OS endpoints, 16-bit port ranges (well-known 0–1023, registered, ephemeral), 5-tuple connection identification, PAT/NAT translation tables, NAT traversal challenges (STUN/TURN), and IPv4 vs IPv6.",
    "diagram": "LAN Client (192.168.1.5:51000) -> [NAT Router: Maps to Public_IP:40001] -> Web Server (93.184.216.34:443)",
    "keyPoints": [
      "A TCP connection is uniquely identified by a 5-tuple: (protocol, src_ip, src_port, dst_ip, dst_port), allowing one server port (443) to serve millions of concurrent clients.",
      "PAT (Port Address Translation) lets thousands of private RFC 1918 devices share a single public IPv4 address by rewriting source IP and source port in a state table.",
      "IPv6 uses 128-bit addresses (eliminating IPv4 exhaustion and NAT necessity), removes header checksums, and forbids mid-path router fragmentation."
    ]
  },
  {
    "id": "cn-mod-6",
    "title": "IPv4 Addressing, CIDR & Subnetting",
    "levelTier": "intermediate",
    "durationMinutes": 16,
    "sourceId": "kurose-ross-8e",
    "overview": "Classless Inter-Domain Routing (CIDR) notation, subnet masks, calculating network ID, broadcast address, first/last usable host IPs, Variable-Length Subnet Masking (VLSM), RFC 1918 private ranges, and Longest Prefix Match.",
    "diagram": "192.168.10.0/26 -> Mask 255.255.255.192 (64 IPs, 62 usable hosts)\nNetwork: .0 | Usable: .1–.62 | Broadcast: .63",
    "keyPoints": [
      "A `/n` CIDR prefix fixes `n` network bits and leaves `32 - n` host bits, giving `2^(32-n) - 2` usable host addresses (excluding all-zeros network ID and all-ones broadcast).",
      "Routers forward packets using Longest Prefix Match (choosing the most specific matching route entry, e.g., `/24` beats `/16` and `/0` default route).",
      "RFC 1918 private IPv4 ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) are non-routable on the public internet and require NAT at the edge."
    ]
  },
  {
    "id": "cn-mod-7",
    "title": "IP Forwarding, Fragmentation & ICMP",
    "levelTier": "intermediate",
    "durationMinutes": 14,
    "sourceId": "rfc-tcp-ip-suite",
    "overview": "IPv4 header fields (TTL, Protocol, Checksum, DF/MF flags, Fragment Offset), MTU and Path MTU Discovery (PMTUD), why fragmentation hurts performance, and ICMP diagnostics (`ping` Echo Request/Reply and `traceroute` TTL expiry).",
    "diagram": "Traceroute: Probe TTL=1 -> Hop 1 drops & sends ICMP Time Exceeded -> Probe TTL=2 -> Hop 2 ... -> Destination",
    "keyPoints": [
      "TTL (Time-To-Live) is decremented by 1 at every L3 router hop; when TTL hits 0, the router drops the packet and returns an ICMP Time Exceeded message, preventing infinite routing loops.",
      "If a packet exceeds the next link's MTU (commonly 1500 bytes on Ethernet) and has the Don't Fragment (DF) bit set, the router drops it and sends ICMP Fragmentation Needed so the sender lowers MSS/packet size (PMTUD).",
      "ICMP operates as a control/diagnostic protocol encapsulated inside IP (L3) used by `ping` and `traceroute`, not a transport protocol like TCP/UDP."
    ]
  },
  {
    "id": "cn-mod-8",
    "title": "Intra-Domain Routing: RIP & OSPF",
    "levelTier": "intermediate",
    "durationMinutes": 16,
    "sourceId": "kurose-ross-8e",
    "overview": "Control plane vs data plane, Distance-Vector routing (Bellman-Ford, RIP hop-count limit, Count-to-Infinity, Split Horizon/Poison Reverse) vs Link-State routing (OSPF LSA flooding, Dijkstra SPF algorithm, areas, fast convergence).",
    "diagram": "Distance Vector (RIP): Neighbors exchange full routing vectors -> Slow convergence / Count-to-Infinity\nLink-State (OSPF): Flood LSAs to all routers -> Each runs Dijkstra SPF independently",
    "keyPoints": [
      "In Distance-Vector (RIP), each router knows only neighbor-reported distances and suffers slow convergence and the count-to-infinity problem on link failures.",
      "In Link-State (OSPF), every router floods link-state advertisements (LSAs) across the area so every router builds a complete topology graph and computes shortest paths via Dijkstra's algorithm.",
      "OSPF supports bandwidth-weighted cost metrics, hierarchical areas, and sub-second convergence, replacing RIP in modern enterprise and ISP backbones."
    ]
  },
  {
    "id": "cn-mod-9",
    "title": "Inter-Domain Routing (BGP) & Anycast",
    "levelTier": "intermediate",
    "durationMinutes": 15,
    "sourceId": "cloudflare-learning-networking",
    "overview": "Autonomous Systems (AS), Border Gateway Protocol (BGP) as a policy-driven Path-Vector protocol over TCP port 179, eBGP vs iBGP, AS-PATH loop prevention, route hijacking & RPKI, and Anycast routing used by CDNs and DNS root servers.",
    "diagram": "[AS 100] <--eBGP--> [AS 200] <--eBGP--> [AS 300]\nAnycast: Same IP prefix announced from Tokyo, Frankfurt & Virginia -> BGP routes users to nearest PoP",
    "keyPoints": [
      "BGP routes between independent Autonomous Systems using Path-Vector announcements (`AS-PATH`) guided by business peering/transit policies rather than pure hop count.",
      "Every router checks if its own ASN already appears in `AS-PATH` to prevent inter-domain routing loops; RPKI cryptographic route-origin validation defends against BGP prefix hijacking.",
      "Anycast advertises the exact same IP prefix from multiple global PoPs so BGP naturally directs each user to the topologically closest edge server."
    ]
  },
  {
    "id": "cn-mod-10",
    "title": "DNS Resolution, Caching & Record Types",
    "levelTier": "intermediate",
    "durationMinutes": 15,
    "sourceId": "kurose-ross-8e",
    "overview": "Hierarchical DNS architecture (Browser/OS cache -> Recursive Resolver -> Root -> TLD -> Authoritative NS), UDP vs TCP port 53, DNS record types (A, AAAA, CNAME, MX, NS, TXT, SRV), TTL caching, GeoDNS, and DoH/DoT privacy.",
    "diagram": "Client -> Recursive Resolver -> (1) Root '.' -> (2) TLD '.com' -> (3) Authoritative 'example.com' -> IP",
    "keyPoints": [
      "Stub clients send a recursive query to their local/ISP/1.1.1.1 resolver, which performs iterative lookups across Root, TLD, and Authoritative nameservers and caches results per TTL.",
      "A maps hostname to IPv4, AAAA to IPv6, CNAME aliases one domain to another (disallowed at zone apex), MX routes email, and TXT stores verification/SPF/DKIM records.",
      "DNS uses UDP port 53 for fast single-packet queries and switches to TCP port 53 for large responses (>512B without EDNS0) or zone transfers; DoH/DoT encrypts queries in transit."
    ]
  },
  {
    "id": "cn-mod-11",
    "title": "UDP & Transport Layer Multiplexing",
    "levelTier": "advanced",
    "durationMinutes": 14,
    "sourceId": "rfc-tcp-ip-suite",
    "overview": "Process-to-process delivery via ports, TCP vs UDP demultiplexing (4-tuple vs 2-tuple), UDP's minimal 8-byte header, zero handshake/head-of-line delay, and modern real-time/QUIC applications built atop UDP.",
    "diagram": "UDP Header (8 bytes): [Src Port (16b) | Dst Port (16b) | Length (16b) | Checksum (16b)] -> Payload",
    "keyPoints": [
      "UDP adds only port multiplexing and an optional/IPv6-mandatory checksum over IP—zero connection setup, zero ACKs, zero congestion control, and zero head-of-line blocking.",
      "A UDP server socket demultiplexes incoming datagrams using only `(dst_ip, dst_port)` (all senders hit the same socket), whereas TCP sockets demultiplex on the full 4-tuple.",
      "Real-time voice/video, gaming, DNS, and HTTP/3 (QUIC) choose UDP because late retransmissions hurt more than dropping an old frame or because custom user-space congestion/stream control runs faster over UDP."
    ]
  },
  {
    "id": "cn-mod-12",
    "title": "TCP Handshake, State Machine & Flow Control",
    "levelTier": "advanced",
    "durationMinutes": 18,
    "sourceId": "rfc-tcp-ip-suite",
    "overview": "TCP connection-oriented byte stream, 3-way handshake (SYN, SYN-ACK, ACK) and ISN randomization, SYN flood & SYN cookies, 4-way teardown and why TIME_WAIT lasts 2*MSL, Sliding Window Flow Control (`rwnd`), and Nagle's algorithm vs TCP_NODELAY.",
    "diagram": "Handshake: Client --SYN(x)--> Server --SYN+ACK(y, ack=x+1)--> Client --ACK(y+1)--> ESTABLISHED\nTeardown: FIN -> ACK -> FIN -> ACK (Active closer enters TIME_WAIT for 2*MSL)",
    "keyPoints": [
      "The 3-way handshake synchronizes initial sequence numbers (ISNs) bidirectionally and verifies both endpoints can send and receive before allocating full connection state (SYN cookies defend against SYN floods).",
      "Teardown needs 4 segments because TCP is full-duplex (each direction closes independently); the active closer waits in TIME_WAIT (2*MSL) so its final ACK can be retransmitted if lost and stale delayed packets expire.",
      "Flow Control uses the receiver's advertised window (`rwnd`) to stop a fast sender from overflowing the receiver's socket buffer (`TCP_NODELAY` disables Nagle batching for low-latency RPCs)."
    ]
  },
  {
    "id": "cn-mod-13",
    "title": "TCP Congestion Control & Reliability",
    "levelTier": "advanced",
    "durationMinutes": 18,
    "sourceId": "kurose-ross-8e",
    "overview": "Sequence and cumulative ACK numbers, RTO timeout vs 3 Duplicate ACKs (Fast Retransmit), `cwnd` vs `ssthresh`, Slow Start (exponential growth), Congestion Avoidance (AIMD linear growth), Fast Recovery, Tahoe vs Reno vs CUBIC/BBR, and Bandwidth-Delay Product (BDP).",
    "diagram": "Slow Start (cwnd doubles per RTT up to ssthresh) -> Congestion Avoidance (+1 MSS per RTT)\n3 Dup ACKs -> Fast Retransmit + halve cwnd (Reno) | RTO Timeout -> cwnd = 1 MSS",
    "keyPoints": [
      "Flow control (`rwnd`) protects the receiver's buffer, whereas Congestion Control (`cwnd`) protects shared network routers from queue collapse (`send_window = min(cwnd, rwnd)`).",
      "3 duplicate ACKs indicate a single lost packet while later packets still arrive (Fast Retransmit + halve `cwnd`), whereas an RTO timeout signals severe congestion (reset `cwnd` to 1 MSS).",
      "Loss-based TCP (Reno/CUBIC) backs off on packet drops (suffering bufferbloat on deep router queues), whereas BBR models bottleneck bandwidth and min-RTT directly."
    ]
  },
  {
    "id": "cn-mod-14",
    "title": "HTTP/1.1, HTTP/2, HTTP/3, WebSockets & gRPC",
    "levelTier": "advanced",
    "durationMinutes": 16,
    "sourceId": "mdn-http-web-docs",
    "overview": "HTTP methods (idempotency and safety of GET/PUT/DELETE vs POST/PATCH), status codes (2xx/3xx/4xx/5xx), HTTP/1.1 Keep-Alive and Head-of-Line blocking, HTTP/2 binary multiplexed streams (and TCP HOL blocking), HTTP/3 over QUIC, and WebSockets vs SSE vs gRPC.",
    "diagram": "HTTP/1.1: 1 req/resp at a time per TCP conn (6 conns/host)\nHTTP/2: Multiplexed streams over 1 TCP conn (TCP HOL remains)\nHTTP/3 (QUIC): Independent encrypted UDP streams (Zero TCP HOL + 0-RTT)",
    "keyPoints": [
      "GET, PUT, and DELETE are idempotent (repeating the same request leaves the server in the same state), whereas POST is not idempotent by default.",
      "HTTP/2 multiplexes concurrent streams over one TCP connection (fixing HTTP/1.1 HOL blocking), yet one lost TCP packet still stalls all streams; HTTP/3 runs over QUIC (UDP) so streams are truly independent.",
      "Use WebSockets for bidirectional low-latency feeds (chat, trading), Server-Sent Events (SSE) for unidirectional server-to-browser streaming, and gRPC (HTTP/2 + Protobuf) for high-throughput microservice RPCs."
    ]
  },
  {
    "id": "cn-mod-15",
    "title": "TLS/HTTPS, PKI, Load Balancing & Network Security",
    "levelTier": "advanced",
    "durationMinutes": 18,
    "sourceId": "cloudflare-learning-networking",
    "overview": "TLS 1.3 1-RTT handshake, asymmetric authentication + ECDHE key exchange (Perfect Forward Secrecy) + fast symmetric AEAD encryption (AES-GCM), X.509 certificate chains & Root CAs, L4 vs L7 load balancers, forward vs reverse proxies, CORS, and DDoS/SYN-flood defense.",
    "diagram": "Client --ClientHello + KeyShare--> Server\nClient <--ServerHello + KeyShare + Cert + Finished-- Server (1-RTT TLS 1.3!)\nBoth derive shared session key -> Fast AES-GCM data transfer",
    "keyPoints": [
      "HTTPS combines asymmetric crypto (verifying the server's CA-signed X.509 certificate and exchanging ephemeral ECDHE keys for Forward Secrecy) with fast symmetric AES-GCM encryption for bulk payload.",
      "TLS 1.3 cuts handshake latency from 2-RTT (TLS 1.2) to 1-RTT (and 0-RTT resumption) while removing weak legacy ciphers like RSA key transport.",
      "L4 Load Balancers route packets by IP/port (ultra-fast, single TCP flow passthrough), whereas L7 Load Balancers terminate TLS/HTTP to route by URL path, headers, or cookies and enforce WAF/rate limits."
    ]
  }
];
