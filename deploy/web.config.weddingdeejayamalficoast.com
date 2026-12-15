<?xml version="1.0" encoding="UTF-8"?>
<!--
  web.config for the OLD site weddingdeejayamalficoast.com (and www).
  Put it in that site's IIS root (it replaces the existing web.config: merge by hand if the old one
  has other settings). Requires the "URL Rewrite" module.
  Every URL gets ONE 301 to the same page on https://www.weddingdeejay.it/ (no redirect chains).
  robots.txt keeps being served, so Google can still crawl the old domain and see the redirects.
-->
<configuration>
  <system.webServer>
    <rewrite>
      <rules>

        <!-- robots.txt stays served by the old domain (no redirect, no further rules) -->
        <rule name="robots" stopProcessing="true">
          <match url="^robots\.txt$" />
          <action type="None" />
        </rule>

        <!-- Pages that exist only on the old site -> closest page on the new one -->
        <rule name="packages" stopProcessing="true">
          <match url="^packages/?$" />
          <action type="Redirect" url="https://www.weddingdeejay.it/your-event/" redirectType="Permanent" appendQueryString="false" />
        </rule>
        <rule name="privacy" stopProcessing="true">
          <match url="^privacy/?$" />
          <action type="Redirect" url="https://www.weddingdeejay.it/privacy-app/" redirectType="Permanent" appendQueryString="false" />
        </rule>
        <rule name="offers" stopProcessing="true">
          <match url="^offers(/.*)?$" />
          <action type="Redirect" url="https://www.weddingdeejay.it/venues/" redirectType="Permanent" appendQueryString="false" />
        </rule>
        <rule name="artist not on new site" stopProcessing="true">
          <match url="^artists/sabatinoabagnale/?$" />
          <action type="Redirect" url="https://www.weddingdeejay.it/artists/" redirectType="Permanent" appendQueryString="false" />
        </rule>
        <rule name="venues not on new site" stopProcessing="true">
          <match url="^venues/(chasseur|helios|masseriapettolecchia|vignamaggio)/?$" />
          <action type="Redirect" url="https://www.weddingdeejay.it/venues/" redirectType="Permanent" appendQueryString="false" />
        </rule>

        <!-- Home -->
        <rule name="home" stopProcessing="true">
          <match url="^$" />
          <action type="Redirect" url="https://www.weddingdeejay.it/" redirectType="Permanent" appendQueryString="false" />
        </rule>

        <!-- Files (images, js, sitemap...) except robots.txt: same path, no trailing slash added -->
        <rule name="files" stopProcessing="true">
          <match url="^(?!robots\.txt$)(.+\.[a-zA-Z0-9]{1,6})$" />
          <action type="Redirect" url="https://www.weddingdeejay.it/{R:1}" redirectType="Permanent" appendQueryString="false" />
        </rule>

        <!-- Every other page: same path, with the trailing slash the new site uses -->
        <rule name="pages" stopProcessing="true">
          <match url="^(.*?)/?$" />
          <action type="Redirect" url="https://www.weddingdeejay.it/{R:1}/" redirectType="Permanent" appendQueryString="false" />
        </rule>

      </rules>
    </rewrite>
  </system.webServer>
</configuration>
