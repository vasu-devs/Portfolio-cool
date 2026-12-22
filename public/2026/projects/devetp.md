# devetp

Follow webappdemo.war from a Maven build into a Tomcat container

Learning · Build study · 2026

## What it is

This Java build study follows a web application from Maven to Tomcat. The crucial detail is the name of the WAR archive. If Maven produces anything other than `webappdemo.war`, the container build can’t copy it.

## How it is used

1. Start with JDK 17 and fetch the Maven dependencies.
2. Run `mvn -B test`, then `mvn -B package` in continuous integration.
3. Copy the archive into Tomcat’s web applications directory during the container build.

## Under the hood

- Packaging: Maven defines the package. The workflow runs the build.
- Runtime: The Dockerfile starts from Tomcat and expects a finished archive. It never runs Maven.

## Where it stands

The study covers packaging only. No deployment or visitor experience has been verified.

## Availability

The source is not public.
