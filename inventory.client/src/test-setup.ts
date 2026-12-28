import { getTestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { ɵresolveComponentResources as resolveComponentResources } from '@angular/core';
import { resolve } from 'node:path';
import { readComponentResources } from './test-setup-resources.io';

const SOURCE_FOLDER = 'src';

const resourceMap = readComponentResources(resolve(process.cwd(), SOURCE_FOLDER));

const resourceResolver = (url: string): Promise<{ text(): Promise<string> }> => {
  const filename = url.split('/').pop()?.split('\\').pop() ?? url;
  const content = resourceMap.get(filename);
  return Promise.resolve({
    text: () => content === undefined
      ? Promise.reject(new Error(`No component resource named '${filename}' exists under src/.`))
      : Promise.resolve(content),
  });
};

getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());

beforeEach(async () => {
  await resolveComponentResources(resourceResolver);
});
