import {
  Avatar,
  Button,
  Column,
  Heading,
  Icon,
  IconButton,
  Media,
  Tag,
  Text,
  Meta,
  Schema,
  Row,
} from "@once-ui-system/core";
import { baseURL } from "@/resources";
import { getLocalizedContent } from "@/i18n/content";
import { type Locale } from "@/i18n/config";
import TableOfContents from "@/components/about/TableOfContents";
import styles from "@/components/about/about.module.scss";
import { SnowyAvatar } from "@/components/about/SnowyAvatar";
import React from "react";
import { WorkResourcePreloader } from "@/components/WorkResourcePreloader";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return Meta.generate({
    title: t("title"),
    description: t("description"),
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(t("title"))}`,
    path: `/${locale}/about`,
  });
}

export default async function About({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { about, person, social } = await getLocalizedContent(locale as Locale);
  const t = await getTranslations({ locale, namespace: "about" });

  const structure = [
    {
      title: about.intro.title,
      display: about.intro.display,
      items: [],
    },
    {
      title: about.work.title,
      display: about.work.display,
      items: about.work.experiences.map((experience) => experience.company),
    },
    {
      title: about.awards?.title ?? "",
      display: about.awards?.display ?? false,
      items: about.awards?.items.map((award) => award.event) ?? [],
    },
    {
      title: about.studies.title,
      display: about.studies.display,
      items: about.studies.institutions.map((institution) => institution.name),
    },
    {
      title: about.technical.title,
      display: about.technical.display,
      items: about.technical.skills.map((skill) => skill.title),
    },
  ];

  return (
    <Column maxWidth="m">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={t("title")}
        description={t("description")}
        path={`/${locale}/about`}
        image={`/api/og/generate?title=${encodeURIComponent(t("title"))}`}
        author={{
          name: person.name,
          url: `${baseURL}/${locale}/about`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      {about.tableOfContent.display && (
        <Column
          left="0"
          style={{ top: "50%", transform: "translateY(-50%)" }}
          position="fixed"
          paddingLeft="24"
          gap="32"
          s={{ hide: true }}
        >
          <TableOfContents structure={structure} about={about} />
        </Column>
      )}
      <Row fillWidth s={{ direction: "column" }} horizontal="center">
        {about.avatar.display && (
          <Column
            className={styles.avatar}
            top="64"
            fitHeight
            position="sticky"
            s={{ position: "relative", style: { top: "auto" } }}
            xs={{ style: { top: "auto" } }}
            minWidth="160"
            paddingX="l"
            paddingBottom="xl"
            gap="m"
            flex={3}
            horizontal="center"
          >
            <SnowyAvatar className={styles.avatarZoom} src={person.avatar} size="xl" />
            <Row gap="8" vertical="center">
              <Icon onBackground="accent-weak" name="globe" />
              {person.location}
            </Row>
            {person.languages && person.languages.length > 0 && (
              <Row wrap gap="8">
                {person.languages.map((language, index) => (
                  <Tag key={index} size="l">
                    {language}
                  </Tag>
                ))}
              </Row>
            )}
          </Column>
        )}
        <Column className={styles.blockAlign} flex={9} maxWidth={40}>
          <Column
            id={about.intro.title}
            fillWidth
            minHeight="160"
            vertical="center"
            marginBottom="32"
          >
            {about.calendar.display && (
              <Row
                fitWidth
                border="brand-alpha-medium"
                background="brand-alpha-weak"
                radius="full"
                padding="4"
                gap="8"
                marginBottom="m"
                vertical="center"
                className={styles.blockAlign}
                style={{
                  backdropFilter: "blur(var(--static-space-1))",
                }}
              >
                <Icon paddingLeft="12" name="calendar" onBackground="brand-weak" />
                <Row paddingX="8">{t("scheduleCall")}</Row>
                <IconButton
                  href={about.calendar.link}
                  data-border="rounded"
                  variant="secondary"
                  icon="chevronRight"
                />
              </Row>
            )}
            <Heading className={styles.textAlign} variant="display-strong-xl">
              {person.name}
            </Heading>
            <Text
              className={styles.textAlign}
              variant="display-default-xs"
              onBackground="neutral-weak"
            >
              {person.role}
            </Text>
            {about.intro.tagline && (
              <Text
                className={`${styles.textAlign} ${styles.tagline}`}
                variant="heading-default-l"
                onBackground="neutral-strong"
              >
                {about.intro.tagline}
              </Text>
            )}
            {(social.length > 0) && (
              <Row
                className={styles.blockAlign}
                paddingTop="20"
                paddingBottom="8"
                gap="8"
                wrap
                horizontal="center"
                fitWidth
                data-border="rounded"
              >
                <React.Fragment key="resume">
                  <Row className={styles.resume} s={{ hide: true }}>
                    <Button
                      href={`/resume/resume-${locale}.pdf`}
                      prefixIcon="download"
                      label={t("resumeDownload")}
                      size="s"
                      weight="default"
                      variant="primary"
                      target="_blank"
                    />
                  </Row>
                  <Row className={styles.resume} hide s={{ hide: false }}>
                    <IconButton
                      size="l"
                      href={`/resume/resume-${locale}.pdf`}
                      icon="download"
                      variant="primary"
                      target="_blank"
                    />
                  </Row>
                </React.Fragment>
                {social.map((item) => {
                  const isMailto = item.link.startsWith("mailto:");
                  const target = isMailto ? "_self" : "_blank";
                  return (
                    item.link && (
                      <React.Fragment key={item.name}>
                        <Row s={{ hide: true }}>
                          <Button
                            href={item.link}
                            prefixIcon={item.icon}
                            label={item.name}
                            size="s"
                            weight="default"
                            variant="secondary"
                            target={target}
                          />
                        </Row>
                        <Row hide s={{ hide: false }}>
                          <IconButton
                            size="l"
                            href={item.link}
                            icon={item.icon}
                            variant="secondary"
                            target={target}
                          />
                        </Row>
                      </React.Fragment>
                    )
                  );
                })}
              </Row>
            )}
          </Column>

          {about.intro.display && (
            <Column fillWidth gap="m" marginBottom="xl">
              <Text variant="body-default-l" onBackground="neutral-weak">
                {about.intro.description}
              </Text>
            </Column>
          )}

          {about.work.display && (
            <>
              <Heading as="h2" id={about.work.title} variant="display-strong-s" marginBottom="l">
                {about.work.title}
              </Heading>
              <div className={styles.timeline}>
                {about.work.experiences.map((experience, index) => (
                  <div
                    key={`${experience.company}-${experience.role}-${index}`}
                    className={`${styles.job} ${experience.current ? styles.jobNow : ""}`}
                  >
                    <Row fillWidth horizontal="between" vertical="end" gap="12" wrap>
                      <Text id={experience.company} variant="heading-strong-l">
                        {experience.company}
                      </Text>
                      <Text variant="body-default-s" onBackground="neutral-weak">
                        {experience.timeframe}
                      </Text>
                    </Row>
                    <Text variant="body-default-s" onBackground="brand-weak" marginBottom="8">
                      {experience.role}
                    </Text>
                    <Column as="ul" gap="8" className={styles.achievements}>
                      {experience.achievements.map(
                        (achievement: React.ReactNode, index: number) => (
                          <Text
                            as="li"
                            variant="body-default-m"
                            onBackground="neutral-weak"
                            key={`${experience.company}-${index}`}
                          >
                            {achievement}
                          </Text>
                        ),
                      )}
                    </Column>
                    {experience.icons && experience.icons.length > 0 && (
                      <a className={styles.appIcons} href={`/${locale}/work`}>
                        {experience.icons.map((icon) => (
                          <img
                            key={icon.src}
                            src={icon.src}
                            alt={icon.alt}
                            title={icon.alt}
                            width={30}
                            height={30}
                            loading="lazy"
                          />
                        ))}
                      </a>
                    )}
                    {experience.images && experience.images.length > 0 && (
                      <Row fillWidth paddingTop="m" gap="12" wrap>
                        {experience.images.map((image, index) => (
                          <Row
                            key={index}
                            border="neutral-medium"
                            radius="m"
                            minWidth={image.width}
                            height={image.height}
                          >
                            <Media
                              enlarge
                              radius="m"
                              sizes={image.width.toString()}
                              alt={image.alt}
                              src={image.src}
                            />
                          </Row>
                        ))}
                      </Row>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}

          {about.awards?.display && (
            <>
              <Heading
                as="h2"
                id={about.awards.title}
                variant="display-strong-s"
                marginBottom="m"
              >
                {about.awards.title}
              </Heading>
              <Column fillWidth gap="l" marginBottom="40">
                {about.awards.items.map((award, index) => (
                  <Column key={`${award.event}-${index}`} fillWidth gap="4">
                    <Row fillWidth horizontal="between" vertical="end" gap="12" wrap>
                      <Text id={award.event} variant="heading-strong-l">
                        {award.event}
                      </Text>
                      <Text variant="body-default-s" onBackground="neutral-weak">
                        {award.date}
                      </Text>
                    </Row>
                    <Text variant="body-default-s" onBackground="brand-weak" marginBottom="8">
                      {award.title}
                    </Text>
                    <Text variant="body-default-m" onBackground="neutral-weak">
                      {award.description}
                    </Text>
                    {award.link && (
                      <Row paddingTop="12">
                        <Button
                          href={award.link.url}
                          suffixIcon="arrowUpRightFromSquare"
                          label={award.link.label}
                          size="s"
                          weight="default"
                          variant="secondary"
                          target="_blank"
                        />
                      </Row>
                    )}
                  </Column>
                ))}
              </Column>
            </>
          )}

          {about.studies.display && (
            <>
              <Heading
                as="h2"
                id={about.studies.title}
                variant="display-strong-s"
                marginBottom="m"
              >
                {about.studies.title}
              </Heading>
              <Column fillWidth gap="l" marginBottom="40">
                {about.studies.institutions.map((institution, index) => (
                  <Column key={`${institution.name}-${index}`} fillWidth gap="4">
                    <Text id={institution.name} variant="heading-strong-l">
                      {institution.name}
                    </Text>
                    <Text variant="heading-default-xs" onBackground="neutral-weak">
                      {institution.description}
                    </Text>
                  </Column>
                ))}
              </Column>
            </>
          )}

          {about.technical.display && (
            <>
              <Heading
                as="h2"
                id={about.technical.title}
                variant="display-strong-s"
                marginBottom="40"
              >
                {about.technical.title}
              </Heading>
              <Column fillWidth gap="l">
                {about.technical.skills.map((skill, index) => (
                  <Column key={`${skill}-${index}`} fillWidth gap="4">
                    <Text id={skill.title} variant="body-default-m">
                      {skill.title}
                    </Text>
                    {skill.description && (
                      <Text variant="body-default-s" onBackground="neutral-weak">
                        {skill.description}
                      </Text>
                    )}
                    {skill.tags && skill.tags.length > 0 && (
                      <Row wrap gap="8" paddingTop="8">
                        {skill.tags.map((tag, tagIndex) => (
                          <Tag key={`${skill.title}-${tagIndex}`} size="l" prefixIcon={tag.icon}>
                            {tag.name}
                          </Tag>
                        ))}
                      </Row>
                    )}
                    {skill.images && skill.images.length > 0 && (
                      <Row fillWidth paddingTop="m" gap="12" wrap>
                        {skill.images.map((image, index) => (
                          <Row
                            key={index}
                            border="neutral-medium"
                            radius="m"
                            minWidth={image.width}
                            height={image.height}
                          >
                            <Media
                              enlarge
                              radius="m"
                              sizes={image.width.toString()}
                              alt={image.alt}
                              src={image.src}
                            />
                          </Row>
                        ))}
                      </Row>
                    )}
                  </Column>
                ))}
              </Column>
            </>
          )}
        </Column>
      </Row>
      <WorkResourcePreloader />
    </Column>
  );
}
