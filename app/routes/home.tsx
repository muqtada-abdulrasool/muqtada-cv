import { Void } from "~/components/void";
import type { Route } from "./+types/home";
import {
  Center,
  Environment,
  Image,
  Text3D,
  useAnimations,
  useGLTF,
} from "@react-three/drei";
import LazyView from "~/components/lazy-view";
import { useIsMobile } from "~/hooks/use-mobile";
import RefractorCube from "~/components/refractor-cube";
import { useEffect, useMemo, useRef, useState } from "react";
import { setOrbTarget } from "~/contexts/orb-context";
import Container from "~/components/container";
import { Avatar, AvatarImage } from "~/components/ui/avatar";
import ReactableText3D from "~/components/reactable-text-3d";
import gsap from "gsap";
import { Separator } from "~/components/ui/separator";
import RefractorSkill, { IconImage } from "~/components/refractor-skill";
import {
  IconAbc,
  IconBallpen,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandNextjs,
  IconBrandReact,
  IconBrandSpotify,
  IconBrandThreejs,
  IconBrandTypescript,
  IconBrandYoutube,
  IconBrush,
  IconCloud,
  IconFileCv,
  IconFileTypeCss,
  IconFileTypeHtml,
  IconFileTypeTs,
  IconHome,
  IconHtml,
  IconMusic,
  IconPaint,
  IconPencil,
  IconServer,
  IconSettings,
  IconUser,
  IconUsersGroup,
  IconWriting,
} from "@tabler/icons-react";
import { DEG2RAD } from "three/src/math/MathUtils.js";
import Seperator3D from "~/components/seperator-3d";
import {
  DoubleSide,
  Group,
  LoopRepeat,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
} from "three";
import { getRandomInt } from "~/utilities/RandomRange";
import { Button, buttonVariants } from "~/components/ui/button";
import { Link } from "react-router";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import CopyLabel from "~/components/copy-label";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Muqtada's Portfolio" },
    {
      name: "description",
      content:
        "Welcome to Muqtada Abdulrasool's portfolio website! Be careful, for if you open it with your phone, it might implode!",
    },
  ];
}

export default function Home() {
  const DRPRef = useRef<Group>(null);
  const orbRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOrbTarget(orbRef.current);
  }, []);

  const isMobile = useIsMobile();

  return (
    <div className="flex flex-col gap-md grow items-center px-3 py-6 sm:px-6 sm:py-12 md:p-20 relative text-white w-full overflow-x-clip">
      {/* Background */}
      <Void
        pattern="/patterns/grid-me.png"
        textureSize={200}
        textureAngle={45}
        speed={10}
        size={50}
      />

      <Container>
        {/* Header with PFP, Title, and Job Title */}
        <div className="flex flex-row gap-4 sm:gap-10 items-center justify-center p-2 sm:p-md w-full">
          {/* <Avatar className="size-60" ref={orbRef}>
            <AvatarImage src="/Muqtada.jpg" />
          </Avatar> */}

          <div className="flex flex-col gap-xs items-center justify-center h-full w-full">
            <div className="flex flex-col gap-sm items-center w-full">
              <ReactableText3D
                charactersFollowMouse
                FollowMouseRadius={200}
                fontPath="/fonts/Helvetica/Helvetica-Rounded-Bold.json"
                fontSize={isMobile ? 1.4 : 1.8}
              >
                MUQTADA
              </ReactableText3D>
              <ReactableText3D
                charactersFollowMouse
                FollowMouseRadius={200}
                fontPath="/fonts/Helvetica/Helvetica-Rounded-Bold.json"
                fontSize={isMobile ? 1.4 : 1.8}
              >
                ABDULRASOOL
              </ReactableText3D>
            </div>

            <ReactableText3D
              fontPath="/fonts/Helvetica/Helvetica.json"
              fontSize={isMobile ? 0.8 : 1}
              color={"#ffd43b"}

              applyAnimationToAllCharacters={false}
              repeatTriggerCount={1}
              masterAnimationRepeat={0}
              animation={(g) =>
                gsap.timeline({ repeat: 4 }).fromTo(
                  g.rotation,
                  {
                    y: 0,
                    duration: 0.1,
                    ease: "none",
                  },
                  {
                    y: 360 * DEG2RAD,
                    duration: 0.1,
                    ease: "none",
                  },
                )
              }
            >
              *Frontend Developer
            </ReactableText3D>
          </div>
        </div>

        {/* Bio */}
        <fieldset className="rounded-lg border border-blue-400/25 bg-[#040d26]/65 p-4 sm:p-5">
          <legend className="-ml-1 px-2 text-xs font-semibold uppercase tracking-widest text-blue-300">
            About Me
          </legend>
          <div className="text-white text-base sm:text-lg leading-relaxed">
            Frontend & Backend Developer and Computer Engineering student with a
            history in React, TypeScript, Music, & English Writing.
            <br />
            <br />
            Experienced in leading development teams, crafting pleasant
            interfaces, and delivering creative solutions across diverse
            projects from game jams to university projects.
          </div>
        </fieldset>

        <Seperator3D
          fontSize={1}
          className="m-auto"
          sceneClassname="-m-4"
          color="#ffd43b"
          animation={(g) => {
            return gsap
              .timeline()
              .fromTo(
                g.rotation,
                {
                  z: 0 * DEG2RAD,
                  duration: 1,
                  ease: "elastic",
                },
                {
                  z: -15 * DEG2RAD,
                  duration: 1,
                  ease: "elastic",
                },
              )
              .to(g.rotation, {
                z: 15 * DEG2RAD,
                duration: 1,
                ease: "elastic",
              });
          }}
        >
          Skills
        </Seperator3D>

        {/* Skills */}
        <div className="grid grid-cols-2 gap-sm sm:gap-md">
          <RefractorSkill icon={<IconBallpen />} color="white" scale={1.5}>
            Frontend
          </RefractorSkill>

          <RefractorSkill icon={<IconServer />} color="white" scale={1.5}>
            Backend
          </RefractorSkill>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-sm sm:gap-md">
          <RefractorSkill icon={<IconBrandThreejs />} color="white">
            THREE.js
          </RefractorSkill>

          <RefractorSkill icon={<IconBrandReact />} color="white">
            React.js
          </RefractorSkill>

          <RefractorSkill icon={<IconBrandNextjs />} color="white">
            NEXT.js
          </RefractorSkill>

          <RefractorSkill icon={<IconUsersGroup />} color="white">
            Technical Lead
          </RefractorSkill>

          <RefractorSkill icon={<IconAbc />} color="white">
            English Writing
          </RefractorSkill>

          <RefractorSkill icon={<IconCloud />} color="white">
            DevOps
          </RefractorSkill>

          <RefractorSkill icon={<IconMusic />} color="white">
            Music
          </RefractorSkill>

          <RefractorSkill icon={<IconWriting />} color="white">
            Creative Writing
          </RefractorSkill>

          <RefractorSkill icon={<IconBrush />} color="white">
            Drawing
          </RefractorSkill>
        </div>

        <Seperator3D
          fontSize={1}
          className="m-auto"
          sceneClassname="-m-4"
          color="#ffd43b"
          applyAnimationToAllCharacters={false}
          repeatTriggerCount={1}
          masterAnimationRepeat={0}
          animation={(g) => {
            return gsap.timeline({ repeat: 4 }).fromTo(
              g.rotation,
              {
                x: 0 * DEG2RAD,
                ease: "none",
              },
              {
                x: 360 * DEG2RAD,
                duration: 0.2,
                ease: "none",
              },
            );
          }}
        >
          Projects
        </Seperator3D>

        {/* Projects */}
        <div className="flex flex-col gap-lg sm:gap-xl w-full">
          {/* DRP */}
          <div className="flex flex-col md:flex-row gap-md w-full">
            <DRP />
            <div className="w-full md:w-1/2 flex flex-col gap-sm">
              <div className="text-2xl font-bold">
                Digital Recruitment Platform
              </div>
              <Separator />
              <div>
                I was the <em>technical lead</em>, the{" "}
                <em>frontend developer</em>, and the <em>DevOps</em> for the
                Digital Recruitment Platform.
                <br />
                <br />
                The DRP is a platform where companies browser and make
                interviews with graduates and students to find suitable hires.
                <br />
                <br />
                The platform has the following:
                <br />
                <strong>+50 companies</strong>
                <br />
                <strong>+200 graduate/student</strong>
                <br />
                <br />
                In the technical lead side, I handled team motivation and
                consistancy, managed tasks in a cenetral website (Trello). I
                kept schedules, called meetings, outlined goals, and kept the
                project within reasonable scope.
                <br />
                <br />
                In terms of the Frontend, the website used React Router and
                Mantine primarily. It supported dark and light themes, as well
                as stylized custom themes. Most importantly, considering the
                platform ran in Iraq, the website had a seamless localization
                implementation. One click and the website turns Arabic in
                milliseconds.
                <br />
                <br />
                Server wise, I handled the Linux server myself. I setup the
                firewall, all networking pipeline, and setup Coolify, the modern
                open source self-hosting platform. I had also implemented a
                pipeline for deploying the platform safely on testing servers
                before publication.
                <br />
                <br />
                An offline, serverless version of the platform available to be
                viewed freely at any time on my website. Consider the button
                below to check it out: (Warning: offline version isn't
                compatible with the Safari browser.)
                <br />
                <br />
              </div>
              <Link
                to="https://drp.muqtada.cv"
                target="_blank"
                className={buttonVariants({
                  variant: "default",
                  // className: "bg-[#DBD854]!",
                })}
                style={{ height: "2.5rem" }}
              >
                Open Offline DRP
              </Link>
              {/* <Link
                to="https://drp.aliraqia.edu.iq"
                target="_blank"
                className={buttonVariants({
                  variant: "default",
                  // className: "bg-[#DBD854]!",
                })}
              >
                Open Official DRP
              </Link> */}
            </div>
          </div>
          <Separator />
          {/* Portfolio Website */}
          <div className="flex flex-col md:flex-row gap-md w-full">
            <MuqtadaCV />
            <div className="w-full md:w-1/2 flex flex-col gap-sm">
              <div className="text-2xl font-bold">Portfolio Website</div>
              <Separator />
              <div>
                I had developed my portfolio with the intention of improving
                niche, rare-to-find skills in the industry. This included, but
                not limited to, <em>rendering 3D models</em>,{" "}
                <em>animations</em>, and{" "}
                <em>creative design approaches that stand out</em>.
                <br />
                <br />
                The portfolio utilizes the library <em>THREE.js</em> to render
                3D elements in the page. I had refrained from using multiple
                canvases throughout as to not hit the WebGL limit, and as such,
                I had to render one fixed canvas with multiple view components
                to render 3D models whenever I needed. This layout renders the
                3D models only at a limited 60 FPS as to not throttle the user's
                computer.
                <br />
                <br />
                The main inspiration for the portfolio, as you may guess, is the
                PlayStation 2. And one of its most difficult effects to
                replicate was the refractor cube. I worked to fine-tune the
                THREE.js shader to make it look as close as possible to how the
                cubes look in the PS2, though, with some added effects.
                <br />
                <br />
                The background is also inspired by the PS2, though I had taken
                some creative liberties here to shake things up a bit. It may
                come as a surprise, but the background is actually just an
                illusion. Using actual 3D models to render infinite scrolling
                was somewhat wasteful in terms of performance, as such, I had
                utilized the CSS perspective warp effect to achieve the look you
                see right now.
                <br />
                <br />I had put much effort and work into the 3D text of the
                website. They are not only animated by choice, they act like
                normal, selectable HTML text. This allows for a seemless
                interaction between the user and the website.
                <br />
                <br />
              </div>
              <Link
                to="https://muqtada.cv"
                target="_blank"
                className={buttonVariants({
                  variant: "default",
                  // className: "bg-[#DBD854]!",
                })}
                style={{ height: "2.5rem" }}
              >
                Open Portfolio
              </Link>
            </div>
          </div>

          <Separator />

          {/* HR Roadmapper Panel */}
          {/* <div className="flex flex-col md:flex-row gap-md w-full">
            <MuqtadaCV />
            <div className="w-full md:w-1/2 flex flex-col gap-sm">
              <div className="text-2xl font-bold">HR Roadmapper</div>
              <Separator />
              <div>Description</div>

              <Link
                to="https://hr.muqtada.cv"
                target="_blank"
                className={buttonVariants({
                  variant: "default",
                })}
              >
                Open HR Roadmapper
              </Link>
            </div>
          </div> */}
          <Separator />
          {/* Heart. Lungs. Liver. Nerves. */}
          <div className="flex flex-col md:flex-row gap-md w-full">
            <HeartLungsLiverNerves />
            <div className="w-full md:w-1/2 flex flex-col gap-sm">
              <div className="text-2xl font-bold">
                Heart. Lungs. Liver. Nerves.
              </div>
              <Separator />
              <div>
                This is one of the fan-made musical track I had composed and
                produced on my own.
                <br />
                <br />I used the Digital Audio Workstation{" "}
                <em>Bitwig Studio</em> to compose and produce. All instruments
                and sounds are of my own chosing except the vocal chop.
                <br />
                <br />
                The track had gathered the following statistics:
                <br />
                <strong>~500,000 Streams on Spotify</strong>
                <br />
                <strong>~420,000 Views on YouTube</strong>
                <br />
                <br />
              </div>
              <div className="flex flex-col sm:flex-row gap-sm sm:gap-md flex-1">
                <Link
                  to="https://open.spotify.com/track/31PMtjcs0cM1AQMBGLjmgO"
                  target="_blank"
                  className={buttonVariants({
                    variant: "default",
                    className: " flex-1",
                  })}
                  style={{ minHeight: "2.5rem" }}
                >
                  <IconBrandSpotify />
                  Listen on Spotify
                </Link>

                <Link
                  to="https://www.youtube.com/watch?v=vcAd6zFbq5I"
                  target="_blank"
                  className={buttonVariants({
                    variant: "default",
                    // className: "bg-[#DBD854]!",
                    className: "flex-1",
                  })}
                  style={{ minHeight: "2.5rem" }}
                >
                  <IconBrandYoutube />
                  Listen on YouTube
                </Link>
              </div>
            </div>
          </div>
          <Separator />
          {/* ...And More! */}
          <div className="flex flex-col md:flex-row gap-md w-full">
            <Gears />
            <div className="w-full md:w-1/2 flex flex-col gap-sm">
              <div className="text-2xl font-bold">...And More!</div>
              <Separator />
              <div>
                I had made many more things in my life that, if I counted
                individually, the length of this section would be quadruple its
                current size.
                <br />
                <br />I had a summer training with Aswar/Titanium in which I had
                developed an{" "}
                <Link
                  to={"https://github.com/muqtada-abdulrasool/hr-admin-panel"}
                  className="text-sky-300 hover:text-[#ffd43b] underline underline-offset-4 decoration-sky-400/50 transition-colors"
                >
                  admin panel
                </Link>{" "}
                from the groundup via NEXT.js and raw CSS.
                <br />
                <br />I also created a simple{" "}
                <Link
                  to={"https://github.com/muqtada-abdulrasool/Bank-Application"}
                  className="text-sky-300 hover:text-[#ffd43b] underline underline-offset-4 decoration-sky-400/50 transition-colors"
                >
                  banking application
                </Link>{" "}
                with GUI in C++ for my professor in college.
                <br />
                <br />I have made numerous{" "}
                <em>Godot projects with GDScript and Python,</em> some of which
                had won prizes and was{" "}
                <Link
                  to={"https://itch.io/jam/wowie-jam-4/rate/1659608"}
                  className="text-sky-300 hover:text-[#ffd43b] underline underline-offset-4 decoration-sky-400/50 transition-colors"
                >
                  top 20
                </Link>{" "}
                in a competition with thousands of other developers. Another
                one,{" "}
                <Link
                  to={"https://darktimestudio.itch.io/siren-in-the-snow"}
                  className="text-sky-300 hover:text-[#ffd43b] underline underline-offset-4 decoration-sky-400/50 transition-colors"
                >
                  Siren in the Snow
                </Link>
                , had thousands of downloads and tens of YouTubers playing it.
                <br />
                <br />I created a{" "}
                <Link
                  to={
                    "https://github.com/muqtada-abdulrasool/Blender-Theme-Changer"
                  }
                  className="text-sky-300 hover:text-[#ffd43b] underline underline-offset-4 decoration-sky-400/50 transition-colors"
                >
                  Blender Addon
                </Link>{" "}
                that customizes all Blender theme perameters in <em>Python</em>.
              </div>
            </div>
          </div>
        </div>

        <Seperator3D
          fontSize={1}
          className="m-auto"
          sceneClassname="-m-4"
          color="#ffd43b"
          characterInstablity
          characterInstabilityDurationRange={[0.05, 0.1]}
          characterInstabilityEase="sine"
          characterInstabilityXRange={[-15, 15]}
          characterInstabilityYRange={[-10, 10]}
          characterInstabilityZRange={[-10, 10]}
        >
          Contact
        </Seperator3D>

        {/* Contact */}
        <div className="flex flex-row gap-md justify-center flex-wrap items-center w-full -mt-4 sm:-mt-xl">
          <CopyLabel>CONTACT@MUQTADA.CV</CopyLabel>
          <CopyLabel>07708415865</CopyLabel>
        </div>
      </Container>

      {/* Links */}
      <div className="flex flex-row flex-wrap gap-3 sm:gap-md justify-center items-center w-full max-w-220">
        <LazyView className="size-20 sm:size-28">
          <RefractorCube
            hoverable
            to="https://www.linkedin.com/in/muqtada-abdulrasool/"
            size={3}
          >
            <IconImage icon={<IconBrandLinkedin />} scale={1} />
          </RefractorCube>
        </LazyView>

        <LazyView className="size-20 sm:size-28">
          <RefractorCube hoverable hoverColor="lime" to="/cv.pdf" size={3}>
            <IconImage icon={<IconFileCv />} scale={1} />
          </RefractorCube>
        </LazyView>

        <LazyView className="size-20 sm:size-28">
          <RefractorCube
            hoverable
            hoverColor="violet"
            to="https://github.com/muqtada-abdulrasool"
            size={3}
          >
            <IconImage icon={<IconBrandGithub />} scale={1} />
          </RefractorCube>
        </LazyView>

        <LazyView className="size-20 sm:size-28">
          <RefractorCube
            hoverable
            hoverColor="red"
            to="https://www.youtube.com/@DiiaBlood"
            size={3}
          >
            <IconImage icon={<IconBrandYoutube />} scale={1} />
          </RefractorCube>
        </LazyView>
      </div>

      <div className="flex justify-center mt-6 sm:mt-xl w-full px-2">
        {/* ©2026 MUQTADA ABDULRASOOL — A Webflow Product. All rights reserved. */}

        <ReactableText3D
          fontSize={0.5}
          applyAnimationToAllCharacters={false}
          masterAnimationRepeat={0}
          animation={(g) => {
            return gsap
              .timeline({ repeat: 0 })
              .fromTo(g.scale, { y: 0, x: 0 }, { y: 2, x: 2, duration: 0.025 })
              .to(g.scale, { y: 1, x: 1, duration: 0.025 });
          }}
        >
          ©2026 MUQTADA ABDULRASOOL — All rights reserved.
        </ReactableText3D>
      </div>
    </div>
  );
}

export function DRP() {
  const [textRef, setTextRef] = useState<Group | null>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!textRef) return;
    const DRPTL = gsap.timeline({ repeat: -1, repeatRefresh: true });
    DRPTL.to(
      textRef.rotation,
      {
        x: () => getRandomInt(-10, -40) * DEG2RAD,
        duration: getRandomInt(1200, 3200) * 0.001,
        ease: "none",
      },
      0,
    )
      .to(
        textRef.rotation,
        {
          y: () => getRandomInt(5, 20) * DEG2RAD,
          duration: getRandomInt(1200, 3200) * 0.001,
          ease: "none",
        },
        0,
      )
      .to(
        textRef.rotation,
        {
          z: () => getRandomInt(5, 20) * DEG2RAD,
          duration: getRandomInt(1200, 3200) * 0.001,
          ease: "none",
        },
        0,
      );

    return () => {
      DRPTL.kill();
    };
  }, [textRef]);

  const curveSegments = isMobile ? 8 : 32;
  const bevelSegments = isMobile ? 3 : 8;

  return (
    <div className="flex justify-center items-center w-full md:w-1/2 h-52 sm:h-60 md:sticky md:top-0">
      <LazyView className="w-52 h-52 sm:w-64 sm:h-64 md:scale-140">
        <Center ref={setTextRef}>
          <ambientLight intensity={1.8} position={[0, 2, 1]} />
          <directionalLight
            castShadow={!isMobile}
            position={[-5, 8, 5]}
            intensity={2.5}
            shadow-mapSize={[512, 512]}
          />

          <Text3D
            height={1}
            size={1.5}
            position={[0, 0, 0]}
            font="/fonts/tilges.json"
            curveSegments={curveSegments}
            bevelEnabled
            bevelSegments={bevelSegments}
            bevelSize={0.05}
            bevelThickness={0.05}
          >
            D
            <meshStandardMaterial color={"#12b886"} />
          </Text3D>

          <Text3D
            height={1}
            size={1.5}
            position={[1.8, 0, 0]}
            font="/fonts/tilges.json"
            curveSegments={curveSegments}
            bevelEnabled
            bevelSegments={bevelSegments}
            bevelSize={0.05}
            bevelThickness={0.05}
          >
            R
            <meshStandardMaterial color={"#228be6"} />
          </Text3D>

          <Text3D
            height={1}
            size={1.5}
            position={[3.6, 0, 0]}
            font="/fonts/tilges.json"
            curveSegments={curveSegments}
            bevelEnabled
            bevelSegments={bevelSegments}
            bevelSize={0.05}
            bevelThickness={0.05}
          >
            P
            <meshStandardMaterial color={"#ff6fa1"} />
          </Text3D>
        </Center>
      </LazyView>
    </div>
  );
}

export function MuqtadaCV() {
  return (
    <div className="flex justify-center items-center w-full md:w-1/2 h-52 sm:h-60 md:sticky md:top-0">
      <LazyView className="w-52 h-52 sm:w-64 sm:h-64 md:scale-140">
        <RefractorCube
          resolution="extreme"
          // color="purple"
          lightIntensity={1}
        />
        <RefractorCube resolution="high" size={1} />
      </LazyView>
    </div>
  );
}

export function HeartLungsLiverNerves() {
  const [ref, setRef] = useState<Group | null>(null);

  useEffect(() => {
    if (!ref) return;
    const DRPTL = gsap.timeline({ repeat: -1, repeatRefresh: true });
    DRPTL.to(
      ref.rotation,
      {
        y: () => `+=${360 * DEG2RAD}`,
        duration: getRandomInt(4200, 6200) * 0.001,
        ease: "none",
      },
      0,
    );

    return () => {
      DRPTL.kill();
    };
  }, [ref]);

  return (
    <div className="flex justify-center items-center w-full md:w-1/2 h-52 sm:h-60 md:sticky md:top-0">
      <LazyView className="w-52 h-52 sm:w-64 sm:h-64 md:scale-140">
        <group ref={setRef}>
          <RefractorCube
            resolution="extreme"
            lightIntensity={1.0}
            size={[3, 0.4, 3]}
            spin={false}
            rotation={[90 * DEG2RAD, 0, 0]}
            ior={1}
            thickness={0.5}
            env="/hdr/dawn.hdr"
          >
            <Image url="/icons/hlln.png" scale={2.5} side={DoubleSide} />
          </RefractorCube>
        </group>
      </LazyView>
    </div>
  );
}

export function Gears() {
  return (
    <div className="flex justify-center items-center w-full md:w-1/2 h-52 sm:h-60 md:sticky md:top-0">
      <LazyView className="w-52 h-52 sm:w-64 sm:h-64 md:scale-140">
        <Environment files={"/hdr/studio.hdr"} environmentIntensity={0.5} />

        {/* Key Light (Front-Right) - Shape & Shadow Definition */}
        <directionalLight position={[5, 8, 5]} intensity={2.5} />

        {/* Rim Light (Back-Left) - Crucial for catching metallic edge highlights */}
        <directionalLight
          position={[-8, 5, -5]}
          intensity={4.5}
          color="#e0f0ff"
        />

        {/* Subtle Ambient Fill */}
        <ambientLight intensity={0.25} />
        <Center>
          <Model />
        </Center>
      </LazyView>
    </div>
  );
}

function Model() {
  const { scene, animations } = useGLTF("/models/cube-gears.glb");
  const { actions, names } = useAnimations(animations, scene);

  useEffect(() => {
    names.forEach((name) => {
      const action = actions[name];
      if (action) {
        action.reset().setLoop(LoopRepeat, Infinity).play();
      }
    });
  }, [actions, names]);

  return (
    <group scale={0.7} rotation={[Math.PI / 4, Math.PI / 4, 0]}>
      <primitive object={scene} />
    </group>
  );
}
