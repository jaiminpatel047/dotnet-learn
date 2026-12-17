import { lesson as awsEc2 } from './aws/aws-ec2';
import { lesson as awsLambda } from './aws/aws-lambda';
import { lesson as awsEks } from './aws/aws-eks';
import { lesson as awsAutoScaling } from './aws/aws-auto-scaling';
import { lesson as awsLoadBalancing } from './aws/aws-load-balancing';
import { lesson as awsS3 } from './aws/aws-s3';
import { lesson as awsEbs } from './aws/aws-ebs';
import { lesson as awsRds } from './aws/aws-rds';
import { lesson as awsDynamodb } from './aws/aws-dynamodb';
import { lesson as awsIam } from './aws/aws-iam';
import { lesson as awsVpc } from './aws/aws-vpc';
import { lesson as awsRoute53 } from './aws/aws-route53';
import { lesson as awsCloudfront } from './aws/aws-cloudfront';
import { lesson as awsSqs } from './aws/aws-sqs';
import { lesson as awsCloudwatch } from './aws/aws-cloudwatch';
import { buildTrack } from './catalog';

export const track = buildTrack({
  id: 'aws',
  path: '/aws',
  codeLanguage: 'shell',
  heading: { en: 'AWS for Developers', gu: 'Developers માટે AWS' },
  intro: { en: 'AWS services in **simple language**.', gu: 'AWS service **સરળ ભાષામાં**.' },
  levels: [
    {
      id: 'aws-compute',
      title: { en: 'Compute', gu: 'Compute' },
      lessons: [
        awsEc2,
        awsLambda,
        awsEks,
        awsAutoScaling,
        awsLoadBalancing,
      ],
    },
    {
      id: 'aws-data',
      title: { en: 'Storage and Databases', gu: 'Storage અને Database' },
      lessons: [
        awsS3,
        awsEbs,
        awsRds,
        awsDynamodb,
      ],
    },
    {
      id: 'aws-network',
      title: { en: 'Security and Network', gu: 'Security અને Network' },
      lessons: [
        awsIam,
        awsVpc,
        awsRoute53,
        awsCloudfront,
      ],
    },
    {
      id: 'aws-operations',
      title: { en: 'Messaging and Monitoring', gu: 'Messaging અને Monitoring' },
      lessons: [
        awsSqs,
        awsCloudwatch,
      ],
    },
  ],
});
