import Image from "next/image";
import Link from "next/link";
import Button from "../form/Button";
import Container from "../layout/container";
import Heading from "../typography/Heading";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import Card from "../Card";

type Props = {};

const geoUrl =
  // "https://raw.githubusercontent.com/deldersveld/topojson/master/world-countries.json";
  "https://github.com/subyfly/topojson/blob/ddfadd22559f770a748f9ccb0062e0ff398169c7/world-countries.json";

const timeline = [
  {
    id: 1,
    title: "Pre Development Digital Twin",
    videoTitle: "Ontologically Anthropocentric Sensory Immersive Simulation",
    videoUrl: "https://digitaltwinacademy.de/videos/PredevDT.mp4",
  },
  {
    id: 2,
    title: "Digitial Twin Experience",
    videoTitle: "Walking through Digital Twin Factory",
    videoUrl: "https://digitaltwinacademy.de/videos/DTExperience.mp4",
  },
  {
    id: 3,
    title: "Digital Twin as Enabler for Sustainability",
    videoTitle: "Virtualisation of real production environment",
    videoUrl: "https://digitaltwinacademy.de/videos/DTSustainability.mp4",
  },
  {
    id: 4,
    title: "Pre-development of Digital Twin: CAx process chain",
    videoTitle: "Multibody Simulation of a Collaborative Robot (EVA)",
    videoUrl: "https://digitaltwinacademy.de/videos/CAxBC.mp4",
  },
  {
    id: 5,
    title: "Pre-development of Digital Twin: MBSE as a Cornerstone",
    videoTitle: "for Digital Twin Development",
    videoUrl: "https://digitaltwinacademy.de/videos/JetEngine.mp4",
  },
  {
    id: 6,
    title: "Pre-development of Digital Twin Factory",
    videoTitle:
      "ENTER the Digital Twin Factory at DiK, TU Darmstadt, Germany !",
    videoUrl: "https://digitaltwinacademy.de/videos/EnterDT.mp4",
  },
  {
    id: 7,
    title: "Pre-development of Digital Twin Cobot, EVA",
    videoTitle: " / Digital Twin Cobot",
    videoUrl: "https://digitaltwinacademy.de/videos/Cobot.mp4",
  },
  {
    id: 8,
    title: "Pre-development of a Digital Twin Racing Car",
    videoTitle:
      "Full-vehicle simulation and Multi-domain Simulation - Front Suspension",
    videoUrl: "https://digitaltwinacademy.de/videos/DTCar.mp4",
  },
];

export default function Home({}: Props) {
  return (
    <>
      <div className="hero">
        <Container>
          <Heading type="h1" className="leading-tight">
            Industrial Internet Of Things / <br></br>
            Digital Twin Platform
          </Heading>
          <p className="text-xl leading-relaxed w-1/2 mb-4 ml-4">
            Identify competency gaps to implement IIoT-Technologies Test on
            connected production equipment/line in Germany and Asia Use the
            Testbed for scalable transformation to global connected production
            line Establish a network for IIoT trainings and research
          </p>
          <Link href="/courses" as="/courses">
            <Button className="mt-4 ml-4">View Courses</Button>
          </Link>
        </Container>
      </div>
      <Container className="mt-4 pt-8 grid grid-cols-3 gap-4">
        <Card>
          <Heading type="h2">Learn</Heading>
          <p className="ml-4 text-lg leading-relaxed">
            Learn about the latest technologies and trends in the field of
            Industrial Internet of Things and Digital Twin with our courses.
            Build your own Digital Twin Factory and learn how to use it with our
            integrated platform. Start small and scale up to a global connected
            production line.
          </p>
        </Card>
        <Card>
          <Heading type="h2">Produce</Heading>
          <p className="ml-4 text-lg leading-relaxed">
            Dozens of machines are already integrated into our platform to
            provide you with a real-world experience. Register now and try out
            our platform with examples from the automotive industry for free.
            See how the platform can be used to improve your production line.
          </p>
        </Card>
        <Card>
          <Heading type="h2" className="mb-4">
            Build
          </Heading>
          <p className="ml-4 text-lg leading-relaxed">
            Do the next step and build your own Digital Twin Factory. Use our
            platform to build your own Digital Twin Factory and learn how to use
            it. Start small and scale up to a global connected production line
            while learning about the latest technologies and trends in the
            field.
          </p>
        </Card>
      </Container>
      <Container className="mt-4 pt-8">
        <Heading type="h2" className="mb-4">
          About the Project
        </Heading>
        <div className="grid grid-cols-2 content-center gap-4 my-4">
          <Image
            alt="Factory iconography"
            width={1024}
            height={1024}
            src="/home/info1.svg"
            className="h-72"
          ></Image>
          <div>
            <p className="leading-relaxed">
              For the public testbed at TU Darmstadt DiK, AI-Dave and AI-Jane
              established a virtual and physical bidirectional interaction
              testbed via Amazon Web Services [AWS], Microsoft Azure or Google
              Cloud through AI-Dave and AI-Janes &apos;Digital Twin Factory
              application. Any client-device (e.g. Holo-Lens 2, HTC Vive Pro,
              Personal Computer, Tablet, Mobil phone etc.) could connect
              securely through cloud-server to the public testbed offered
              industrial machineries (e.g. collaborative robots, industrial
              production/assembly line etc.). The bidirectional control through
              AI-Dave and AI-Jane&apos;s &apos;Digital Twin Factory&apos;
              application allows the client-devices to interact with the level
              of Manufacturing Execution System [MES], the level of Programmable
              Logic Controller [PLC] as well as the level of any interlinked
              sensor or actuator.
            </p>
            <p className="leading-relaxed">
              Additionally, for internal and external models, software or
              hardware extensions, the developer will be guided interactively
              through model integration (CAD, FEM, MBS, CFD etc.) as well as
              data orchestration (REST-architecture for SOA, TCP/IP, OPC UA,
              MQTT, I/O Level etc.) with the existing Digital Twin Factory
              architecture.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 my-4">
          <div>
            <p className="leading-relaxed">
              Therefore, use cases like cloud conditioning and order monitoring
              or cloud dashboard engineering are basic functionalities. Advanced
              cloud production order and single actuator execution as well as
              cloud simulation model-based preventive and predictive maintenance
              are established. Professionally, cloud virtual commissioning and
              semi-automatic EBOM to MBOM transformation could be developed,
              tested and operated virtually or physically though public cloud
              providers e.g. AWS, Azure, Google Cloud etc.. Alternatively,
              private cloud environment at HRZ-Servers [Hochschulrechenzentrum],
              TU Darmstadt DiK, Germany could be used. Industrial production
              equipments were well established and connected for Europe-Asia
              cross boarder test.
            </p>
            <p className="leading-relaxed">
              Finally, the provided use cases and benefits for enterprise are
              methodologically supported by the VDMA (German Mechanical
              Engineering Industry Association) Industrie 4.0 Toolboxes. The
              VDMA Industrie 4.0 Toolboxes are well established and accepted by
              hundreds of German small and medium-sized enterprises.
            </p>
          </div>
          <Image
            alt="Factory iconography"
            width={1024}
            height={1024}
            src="/home/info2.svg"
            className="h-72"
          ></Image>
        </div>
        <div className="mt-8">
          <Heading type="h2">
            Global Value Network - Digital Twin Factory
          </Heading>
          <ComposableMap>
            <Geographies geography={geoUrl}>
              {({ geographies }: any) =>
                geographies.map((geo: any) => (
                  <Geography key={geo.rsmKey} geography={geo} fill="#aaa" />
                ))
              }
            </Geographies>
          </ComposableMap>
          <Heading type="h2" className="mt-8">
            Solution Preview
          </Heading>
        </div>
        <ol className="relative border-l border-orange-500">
          {timeline.map((item) => (
            <li key={item.id} className="mb-10 ml-4">
              <div className="absolute w-3 h-3 bg-gray-200 rounded-full mt-1.5 -left-1.5 border border-white dark:border-gray-900 dark:bg-gray-700"></div>
              <time className="mb-1 text-xl font-normal leading-none text-orange-400">
                {item.title}
              </time>
              <h3 className="text-2xl font-semibold text-white mb-2">
                {item.videoTitle}
              </h3>
              <video
                src={item.videoUrl}
                controls={true}
                width="512"
                height="288"
              ></video>
            </li>
          ))}
        </ol>
      </Container>
    </>
  );
}
