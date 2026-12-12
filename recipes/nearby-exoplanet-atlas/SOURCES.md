# The nearby exoplanet map

The December 12, 2026 edition contains 493 planets around 302 host stars within 100 light-years. Each dot marks a different host. The bullseye marks today's host, and the cross marks the Sun. A star directly above or below the Sun could appear next to it in this top-down view. The text gives the full three-dimensional distance and the height above or below a plane through the Sun parallel to the Galactic plane.

## Measurements

The recipe uses the default published solution in the NASA Exoplanet Archive's Planetary Systems table for each confirmed planet. Entries need an unrestricted orbital-period measurement, host coordinates, and a positive distance below 100 light-years. Controversial identifications and one-sided orbital-period limits are omitted. A radius appears only when that solution supplies a value without a limit flag. The discovery year is the published discovery year. Follow a planet’s name to see the archive's references, uncertainties and alternative solutions. [Planetary Systems dataset](https://doi.org/10.26133/NEA12) · [Column definitions](https://exoplanetarchive.ipac.caltech.edu/docs/API_PS_columns.html)

Host right ascension and declination are converted to a unit direction, rotated from ICRS into Galactic coordinates, and multiplied by distance. The horizontal axis points toward Galactic longitude 0° and the vertical axis toward longitude 90°. One map unit equals one light-year on both axes. Dots show projected star positions. Orbital sizes would be too small to see at this scale. [ESA Gaia astrometric transformations, Eq. 4.84](https://gea.esac.esa.int/archive/documentation/GDR4/Data_processing/chap_cu3ast/sec_cu3ast_intro/ssec_cu3ast_intro_tansforms.html)

The following query produced the bundled snapshot from the archive's public TAP service. The snapshot supplies the display without network calls. Local calendar days index a deterministic ordering, so each planet appears once in 493 days. [Archive TAP documentation](https://exoplanetarchive.ipac.caltech.edu/docs/TAP/usingTAP.html)

```sql
SELECT pl_name, hostname, ra, dec, sy_dist, pl_orbper, pl_rade, pl_radelim,
       disc_year, discoverymethod
FROM ps
WHERE default_flag = 1 AND pl_controv_flag = 0
  AND sy_dist > 0 AND sy_dist < 30.66
  AND pl_orbper > 0 AND pl_orbperlim = 0
  AND ra IS NOT NULL AND dec IS NOT NULL
ORDER BY pl_name
```

Data credit goes to the NASA Exoplanet Archive, operated by Caltech under contract with NASA through the Exoplanet Exploration Program. The sky diagram is drawn from the public numeric measurements. [Archive acknowledgement](https://exoplanetarchive.ipac.caltech.edu/docs/acknowledge.html) · [Christiansen et al. (2025)](https://doi.org/10.3847/PSJ/ade3c2)
