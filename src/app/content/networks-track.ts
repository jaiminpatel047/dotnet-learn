import { lesson as netOsi } from './networks/net-osi';
import { lesson as netTcpip } from './networks/net-tcpip';
import { lesson as netIpAddressing } from './networks/net-ip-addressing';
import { lesson as netSubnetting } from './networks/net-subnetting';
import { lesson as netMacArp } from './networks/net-mac-arp';
import { lesson as netDns } from './networks/net-dns';
import { lesson as netDhcp } from './networks/net-dhcp';
import { lesson as netTcpUdp } from './networks/net-tcp-udp';
import { lesson as netHandshake } from './networks/net-handshake';
import { lesson as netPortsSockets } from './networks/net-ports-sockets';
import { lesson as netHttpHttps } from './networks/net-http-https';
import { lesson as netTls } from './networks/net-tls';
import { lesson as netNat } from './networks/net-nat';
import { lesson as netRouting } from './networks/net-routing';
import { lesson as netSwitchesRouters } from './networks/net-switches-routers';
import { lesson as netFirewalls } from './networks/net-firewalls';
import { lesson as netProxiesVpn } from './networks/net-proxies-vpn';
import { lesson as netLoadBalancers } from './networks/net-load-balancers';
import { lesson as netLatency } from './networks/net-latency';
import { lesson as netBandwidth } from './networks/net-bandwidth';
import { buildTrack } from './catalog';

export const track = buildTrack({
  id: 'networks',
  path: '/networks',
  codeLanguage: 'shell',
  heading: { en: 'Computer Networks', gu: 'Computer Networks' },
  intro: { en: 'How computers talk, in **simple language**.', gu: 'Computer એકબીજા સાથે કેવી રીતે વાત કરે છે, **સરળ ભાષામાં**.' },
  levels: [
    {
      id: 'net-models',
      title: { en: 'Models and Addresses', gu: 'Models અને Addresses' },
      lessons: [
        netOsi,
        netTcpip,
        netIpAddressing,
        netSubnetting,
        netMacArp,
      ],
    },
    {
      id: 'net-protocols',
      title: { en: 'Core Protocols', gu: 'મુખ્ય Protocols' },
      lessons: [
        netDns,
        netDhcp,
        netTcpUdp,
        netHandshake,
        netPortsSockets,
        netHttpHttps,
        netTls,
      ],
    },
    {
      id: 'net-devices',
      title: { en: 'Devices and Traffic', gu: 'Devices અને Traffic' },
      lessons: [
        netNat,
        netRouting,
        netSwitchesRouters,
        netFirewalls,
        netProxiesVpn,
        netLoadBalancers,
      ],
    },
    {
      id: 'net-performance',
      title: { en: 'Performance', gu: 'Performance' },
      lessons: [
        netLatency,
        netBandwidth,
      ],
    },
  ],
});
