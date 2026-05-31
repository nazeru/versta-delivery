FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS base
USER $APP_UID
WORKDIR /app
EXPOSE 8080

FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
ARG BUILD_CONFIGURATION=Release
WORKDIR /src
COPY ["VerstaDelivery.Api/VerstaDelivery.Api.csproj", "VerstaDelivery.Api/"]
RUN dotnet restore "VerstaDelivery.Api/VerstaDelivery.Api.csproj"
COPY . .
WORKDIR "/src/VerstaDelivery.Api"
RUN dotnet build "./VerstaDelivery.Api.csproj" -c $BUILD_CONFIGURATION -o /app/build

FROM build AS publish
ARG BUILD_CONFIGURATION=Release
RUN dotnet publish "./VerstaDelivery.Api.csproj" -c $BUILD_CONFIGURATION -o /app/publish /p:UseAppHost=false

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "VerstaDelivery.Api.dll"]
