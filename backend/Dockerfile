# Use Java 21 base image
FROM eclipse-temurin:21-jdk

# Set working dir
WORKDIR /app

# Copy wrapper from root
COPY ../.mvn .mvn
COPY ../mvnw ../pom.xml ./
COPY credential.json /app/credential.json


# Copy the source code from backend
COPY ./src ./src

# Build the app
RUN chmod +x mvnw && ./mvnw package -DskipTests

# Expose port
EXPOSE 8080

# Run the jar
CMD ["java", "-jar", "target/api-0.0.1-SNAPSHOT.jar"]
