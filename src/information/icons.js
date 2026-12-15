import {
  FaGithub,
  FaExternalLinkAlt,
  FaReact,
  FaNodeJs,
  FaCss3Alt,
  FaJsSquare,
  FaEnvelope,
  FaLinkedin,
  FaTimes,
  FaJava,
  FaWhatsapp,
  FaServer,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiDownload } from "react-icons/fi";
import { GiBearHead } from "react-icons/gi";
import {
  SiMysql,
  SiFirebase,
  SiPhp,
  SiTypescript,
  SiC,
  SiCplusplus,
  SiPython,
  SiHtml5,
  SiRedux,
  SiMui,
  SiExpress,
  SiSqlite,
  SiSwagger,
  SiDocker,
  SiPostman,
  SiGit,
  SiLinux,
  SiExpo,
  SiFastapi,
  SiPostgresql,
  SiPrisma,
  SiRedis,
  SiOpencv,
  SiNginx,
} from "react-icons/si";

const icons = {
  // Lenguajes
  js: FaJsSquare,
  ts: SiTypescript,
  java: FaJava,
  cpp: SiCplusplus,
  c: SiC,
  python: SiPython,
  php: SiPhp,

  html: SiHtml5,
  css: FaCss3Alt,
  react: FaReact,
  reactNative: FaReact,
  expo: SiExpo,
  redux: SiRedux,
  zustand: GiBearHead, // Placeholder: react-icons no tiene icono oficial de Zustand
  material: SiMui,

  node: FaNodeJs,
  express: SiExpress,
  fastapi: SiFastapi,
  postgresql: SiPostgresql,
  prisma: SiPrisma,
  redis: SiRedis,
  mysql: SiMysql,
  firebase: SiFirebase,
  sqlite: SiSqlite,
  opencv: SiOpencv,

  git: SiGit,
  github: FaGithub,
  swagger: SiSwagger,
  docker: SiDocker,
  linux: SiLinux,
  vps: FaServer,
  nginx: SiNginx,
  postman: SiPostman,

  link: FaExternalLinkAlt,
  close: FaTimes,
  x: FaXTwitter,
  dowloand: FiDownload,
  linkedin: FaLinkedin,
  whatsapp: FaWhatsapp,
  envelpo: FaEnvelope,
};

export default icons;