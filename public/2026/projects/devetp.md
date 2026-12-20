# devetp

From a Maven build to a Tomcat web application

Learning · Build study · 2026

## What it is

This Java build study follows one file from a continuous integration job to a web server. The handoff is a WAR file, an archive that Tomcat can load as a web application.

## How it is used

1. Start with JDK 17. Maven fetches dependencies before the test step.
2. The workflow runs `mvn -B test`, then `mvn -B package`. Look for `webappdemo.war` in the build output.
3. The container build copies that archive into Tomcat’s web applications directory. A missing or differently named archive would stop the copy.

## Under the hood

- Build contract: The Maven project defines the package. The workflow tells the runner how to produce it.
- Runtime: The Dockerfile starts from Tomcat and expects the package to exist already. It contains no Maven build step.

## Where it stands

These files document the packaging process. They don’t establish what a visitor could do on a deployed site.

## Availability

The source is not public.
