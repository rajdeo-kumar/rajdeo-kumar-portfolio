package com.portfolio.config;

import com.portfolio.entity.AppConfig;
import com.portfolio.entity.City;
import com.portfolio.entity.Country;
import com.portfolio.entity.Expertise;
import com.portfolio.entity.State;
import com.portfolio.repository.AppConfigRepository;
import com.portfolio.repository.CityRepository;
import com.portfolio.repository.CountryRepository;
import com.portfolio.repository.ExpertiseRepository;
import com.portfolio.repository.StateRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;
import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataSeeder implements ApplicationRunner {

    private final CountryRepository countryRepository;
    private final StateRepository stateRepository;
    private final CityRepository cityRepository;
    private final AppConfigRepository appConfigRepository;
    private final ExpertiseRepository expertiseRepository;

    @Override
    public void run(ApplicationArguments args) {
        if (countryRepository.count() == 0) {
            log.info("Seeding countries and states...");

            Country india  = save(new Country(null, "India", "IN", "+91"));
            Country us     = save(new Country(null, "United States", "US", "+1"));
            Country uk     = save(new Country(null, "United Kingdom", "GB", "+44"));
            Country aus    = save(new Country(null, "Australia", "AU", "+61"));
            Country canada = save(new Country(null, "Canada", "CA", "+1"));
            Country sg     = save(new Country(null, "Singapore", "SG", "+65"));
            Country uae    = save(new Country(null, "United Arab Emirates", "AE", "+971"));
            Country ger    = save(new Country(null, "Germany", "DE", "+49"));
            Country fr     = save(new Country(null, "France", "FR", "+33"));
            Country nz     = save(new Country(null, "New Zealand", "NZ", "+64"));

            seedStates(india.getId(), List.of(
            "Andhra Pradesh:AP","Arunachal Pradesh:AR","Assam:AS","Bihar:BR",
            "Chhattisgarh:CG","Goa:GA","Gujarat:GJ","Haryana:HR",
            "Himachal Pradesh:HP","Jharkhand:JH","Karnataka:KA","Kerala:KL",
            "Madhya Pradesh:MP","Maharashtra:MH","Manipur:MN","Meghalaya:ML",
            "Mizoram:MZ","Nagaland:NL","Odisha:OD","Punjab:PB",
            "Rajasthan:RJ","Sikkim:SK","Tamil Nadu:TN","Telangana:TS",
            "Tripura:TR","Uttar Pradesh:UP","Uttarakhand:UK","West Bengal:WB",
            "Delhi:DL","Jammu and Kashmir:JK","Ladakh:LA","Chandigarh:CH","Puducherry:PY"
            ));
            seedStates(us.getId(), List.of(
            "Alabama:AL","Alaska:AK","Arizona:AZ","Arkansas:AR","California:CA",
            "Colorado:CO","Connecticut:CT","Delaware:DE","Florida:FL","Georgia:GA",
            "Hawaii:HI","Idaho:ID","Illinois:IL","Indiana:IN","Iowa:IA","Kansas:KS",
            "Kentucky:KY","Louisiana:LA","Maine:ME","Maryland:MD","Massachusetts:MA",
            "Michigan:MI","Minnesota:MN","Mississippi:MS","Missouri:MO","Montana:MT",
            "Nebraska:NE","Nevada:NV","New Hampshire:NH","New Jersey:NJ",
            "New Mexico:NM","New York:NY","North Carolina:NC","North Dakota:ND",
            "Ohio:OH","Oklahoma:OK","Oregon:OR","Pennsylvania:PA","Rhode Island:RI",
            "South Carolina:SC","South Dakota:SD","Tennessee:TN","Texas:TX","Utah:UT",
            "Vermont:VT","Virginia:VA","Washington:WA","West Virginia:WV",
            "Wisconsin:WI","Wyoming:WY"
            ));
            seedStates(uk.getId(),     List.of("England:ENG","Scotland:SCT","Wales:WLS","Northern Ireland:NIR"));
            seedStates(aus.getId(),    List.of("New South Wales:NSW","Victoria:VIC","Queensland:QLD","Western Australia:WA","South Australia:SA","Tasmania:TAS","Australian Capital Territory:ACT","Northern Territory:NT"));
            seedStates(canada.getId(), List.of("Alberta:AB","British Columbia:BC","Manitoba:MB","New Brunswick:NB","Newfoundland and Labrador:NL","Nova Scotia:NS","Ontario:ON","Prince Edward Island:PE","Quebec:QC","Saskatchewan:SK"));
            seedStates(sg.getId(),     List.of("Singapore:SG"));
            seedStates(uae.getId(),    List.of("Abu Dhabi:AD","Dubai:DU","Sharjah:SH","Ajman:AJ","Umm Al Quwain:UQ","Ras Al Khaimah:RK","Fujairah:FU"));
            seedStates(ger.getId(),    List.of("Bavaria:BY","Berlin:BE","Brandenburg:BB","Bremen:HB","Hamburg:HH","Hesse:HE","Lower Saxony:NI","North Rhine-Westphalia:NW","Rhineland-Palatinate:RP","Saarland:SL","Saxony:SN","Saxony-Anhalt:ST","Schleswig-Holstein:SH","Thuringia:TH","Baden-Wurttemberg:BW"));
            seedStates(fr.getId(),     List.of("Ile-de-France:IDF","Auvergne-Rhone-Alpes:ARA","Nouvelle-Aquitaine:NAQ","Occitanie:OCC","Grand Est:GES","Hauts-de-France:HDF","Bretagne:BRE","Pays de la Loire:PDL","Normandie:NOR","Bourgogne-Franche-Comte:BFC","Centre-Val de Loire:CVL","Corse:COR"));
            seedStates(nz.getId(),     List.of("Auckland:AUK","Wellington:WGN","Canterbury:CAN","Waikato:WKO","Bay of Plenty:BOP","Otago:OTA","Northland:NTL","Taranaki:TKI"));
        }

        if (cityRepository.count() == 0) {
            log.info("Seeding cities...");
            for (State state : stateRepository.findAll()) {
                cityRepository.save(new City(null, state.getId(), state.getName() + " City"));
                cityRepository.save(new City(null, state.getId(), state.getName() + " Central"));
            }
        }

        log.info("Master location data seeded successfully.");

        // Seed default session timeout config (2 minutes) if not already present
        appConfigRepository.findByConfigKey("session_timeout_minutes").ifPresentOrElse(
            c -> log.info("session_timeout_minutes already configured: {} min", c.getConfigValue()),
            () -> {
                AppConfig cfg = new AppConfig();
                cfg.setConfigKey("session_timeout_minutes");
                cfg.setConfigValue("2");
                cfg.setDescription("Admin dashboard session timeout in minutes. Change this value to adjust how long a session stays active before automatic logout.");
                appConfigRepository.save(cfg);
                log.info("Seeded default session_timeout_minutes = 2");
            }
        );

        seedExpertise();
    }

    private Country save(Country c) { return countryRepository.save(c); }

    private void seedStates(Long cid, List<String> entries) {
        for (String e : entries) {
            String[] p = e.split(":");
            stateRepository.save(new State(null, cid, p[0], p.length > 1 ? p[1] : ""));
        }
    }

    private void seedExpertise() {
        if (expertiseRepository.count() > 0) {
            log.info("Expertise data already seeded.");
            return;
        }

        log.info("Seeding expertise data...");
        expertiseRepository.save(new Expertise(
            null,
            "Spring Boot & Microservices",
            "5+ Years",
            String.join("\n",
                "Design serverless microservices using Spring Boot on AWS Lambda.",
                "Designed and implemented RESTful microservices for high-traffic enterprise applications.",
                "Built Spring Boot applications integrated with Kafka, Redis, and external APIs.",
                "Applied design patterns such as SAGA, Transactional, and CQRS for maintainable solutions.",
                "Applied resiliency patterns to ensure availability and stability with fallback behavior.",
                "Implemented security patterns using JWT/OAuth2 to protect API gateway and services.",
                "Migrated monolithic applications to microservices, reducing deployment cycles and improving scalability."
            ),
            1
        ));

        expertiseRepository.save(new Expertise(
            null,
            "Java Development with Spring and Spring Boot",
            "8+ Years",
            String.join("\n",
                "Proficient in Java, J2EE, Spring Boot, Hibernate, and Microservices.",
                "Designed and developed scalable enterprise applications and APIs.",
                "Experience in enterprise integrations and backend system development."
            ),
            2
        ));

        expertiseRepository.save(new Expertise(
            null,
            "DevOps and Support",
            "4 Years",
            String.join("\n",
                "Hands-on experience with CI/CD pipelines (Jenkins, GitHub Actions, GitLab CI/CD).",
                "Containerization and orchestration using Docker and Kubernetes.",
                "Cloud deployment and automation on AWS (EC2, S3, RDS, Lambda) and Azure.",
                "Automated infrastructure provisioning with Terraform and CloudFormation."
            ),
            3
        ));

        expertiseRepository.save(new Expertise(
            null,
            "PostgreSQL Database Administration and Developer",
            "1.5 Years",
            String.join("\n",
                "RDS administration and version upgrades for enterprise applications.",
                "Configured master-slave replication in monolithic environments.",
                "Implemented read replication of AWS RDS PostgreSQL databases.",
                "Handled database migration (DB2/Oracle to PostgreSQL) with data migration via CSV exports.",
                "Performed performance tuning, query optimization, and stored procedure refactoring."
            ),
            4
        ));
        log.info("Seeded default expertise entries.");
    }
}