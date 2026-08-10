import { Router } from "express";
import emailsRoutes from "./emails.routes.js";
import contactsRoutes from "./contacts.routes.js";
import contactListsRoutes from "./contact-lists.routes.js";
import contactPropertiesRoutes from "./contact-properties.routes.js";
import customFieldsRoutes from "./custom-fields.routes.js";
import templatesRoutes from "./templates.routes.js";
import sendersRoutes from "./senders.routes.js";
import domainsRoutes from "./domains.routes.js";
import campaignsRoutes from "./campaigns.routes.js";
import automationsRoutes from "./automations.routes.js";
import eventsRoutes from "./events.routes.js";
import suppressionGroupsRoutes from "./suppression-groups.routes.js";
import webhooksRoutes from "./webhooks.routes.js";
import inboundEmailsRoutes from "./inbound-emails.routes.js";
import projectsRoutes from "./projects.routes.js";

// Each resource's router is mounted at its basePath, so the paths registered
// inside src/routes/*.routes.js are relative to it: the full route is
// basePath + the path in the routes file.
const RESOURCES = [
  { name: "emails", basePath: "/mails", router: emailsRoutes },
  { name: "contacts", basePath: "/contacts", router: contactsRoutes },
  {
    name: "contact-lists",
    basePath: "/contact-lists",
    router: contactListsRoutes,
  },
  {
    name: "contact-properties",
    basePath: "/contact-properties",
    router: contactPropertiesRoutes,
  },
  {
    name: "custom-fields",
    basePath: "/custom-fields",
    router: customFieldsRoutes,
  },
  { name: "templates", basePath: "/templates", router: templatesRoutes },
  { name: "senders", basePath: "/senders", router: sendersRoutes },
  { name: "domains", basePath: "/domains", router: domainsRoutes },
  { name: "campaigns", basePath: "/campaigns", router: campaignsRoutes },
  {
    name: "automations",
    basePath: "/automations",
    router: automationsRoutes,
  },
  { name: "events", basePath: "/events", router: eventsRoutes },
  {
    name: "suppression-groups",
    basePath: "/suppression-groups",
    router: suppressionGroupsRoutes,
  },
  { name: "webhooks", basePath: "/webhooks", router: webhooksRoutes },
  {
    name: "inbound-emails",
    basePath: "/inbound-emails",
    router: inboundEmailsRoutes,
  },
  {
    name: "projects",
    basePath: "/account/projects",
    router: projectsRoutes,
  },
];

// One router mounting every resource, so src/app.js stays a single app.use().
function buildRouter() {
  const router = Router();
  for (const { basePath, router: resourceRouter } of RESOURCES) {
    router.use(basePath, resourceRouter);
  }
  return router;
}

const resourceNames = RESOURCES.map(({ name }) => name);

export { buildRouter, resourceNames };
