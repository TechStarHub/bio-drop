"use client";
import { useState } from "react";
import SearchPeople from "./Search";
import PeopleCard from "./PeopleCard";
import Pagination from "./Pagination/Pagination";
import people from "@/data/people.json";
import { useSearch } from "@/hooks";
import { PeopleCardType } from "@/types";

export default function FilteredPeople() {
  const [pageSize, setPageSize] = useState(15);
  const {
    filteredItems,
    searchQuery,
    setSearchQuery,
    currentPage,
    totalPages,
    totalItems,
    itemsPerPage,
    onPageChange,
  } = useSearch<PeopleCardType>(people, { itemsPerPage: pageSize });

  return (
    <>
      <SearchPeople search={searchQuery} setSearch={setSearchQuery} />
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <p className="text-lg font-medium">People ({totalItems})</p>
        <label className="flex items-center gap-2 text-sm">
          People per page
          <select
            className="rounded border border-gray-300 bg-white px-2 py-1"
            value={itemsPerPage}
            onChange={(event) => {
              setPageSize(Number(event.target.value));
              onPageChange(1);
            }}
          >
            {[15, 30, 60].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="w-full grid gap-3 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-flow-rows mt-2 mb-8">
        {filteredItems.map((person: any) => (
          <PeopleCard key={person.id} people={person} />
        ))}
      </div>
      <Pagination
        key={itemsPerPage}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
        itemsPerPage={itemsPerPage}
        totalItems={totalItems}
      />
    </>
  );
}
