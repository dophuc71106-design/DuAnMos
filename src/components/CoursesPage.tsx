import React, { useState, useMemo } from 'react';
import { Course, CourseCategory, CourseLevel, FilterState } from '../types';
import { Star, Users, ChevronLeft, ChevronRight, SlidersHorizontal, Search, RotateCcw } from 'lucide-react';

interface CoursesPageProps {
  courses: Course[];
  onSelectCourse: (course: Course) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const CoursesPage: React.FC<CoursesPageProps> = ({
  courses,
  onSelectCourse,
  searchQuery,
  onSearchChange,
}) => {
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    levels: [],
    minPrice: 0,
    maxPrice: 200,
    searchQuery: '',
    sortBy: 'recommended',
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<CourseCategory, number> = {
      Word: 0,
      Excel: 0,
      PowerPoint: 0,
      Outlook: 0,
    };
    courses.forEach((c) => {
      if (counts[c.category] !== undefined) {
        counts[c.category]++;
      }
    });
    return counts;
  }, [courses]);

  // Level counts
  const levelCounts = useMemo(() => {
    const counts: Record<CourseLevel, number> = {
      Associate: 0,
      Expert: 0,
    };
    courses.forEach((c) => {
      if (counts[c.level] !== undefined) {
        counts[c.level]++;
      }
    });
    return counts;
  }, [courses]);

  // Filter & Sort Logic
  const filteredCourses = useMemo(() => {
    return courses
      .filter((course) => {
        // Search
        const query = searchQuery.trim().toLowerCase();
        if (query) {
          const matchTitle = course.title.toLowerCase().includes(query);
          const matchDesc = course.description.toLowerCase().includes(query);
          const matchCategory = course.category.toLowerCase().includes(query);
          const matchInstructor = course.instructor.name.toLowerCase().includes(query);
          if (!matchTitle && !matchDesc && !matchCategory && !matchInstructor) {
            return false;
          }
        }

        // Category filter
        if (filters.categories.length > 0 && !filters.categories.includes(course.category)) {
          return false;
        }

        // Level filter
        if (filters.levels.length > 0 && !filters.levels.includes(course.level)) {
          return false;
        }

        // Price filter
        if (course.price < filters.minPrice || course.price > filters.maxPrice) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (filters.sortBy === 'price-asc') return a.price - b.price;
        if (filters.sortBy === 'price-desc') return b.price - a.price;
        if (filters.sortBy === 'rating') return b.rating - a.rating;
        if (filters.sortBy === 'popular') return b.studentsCount - a.studentsCount;
        return 0; // recommended default
      });
  }, [courses, filters, searchQuery]);

  // Paginated
  const totalPages = Math.ceil(filteredCourses.length / itemsPerPage) || 1;
  const paginatedCourses = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredCourses.slice(start, start + itemsPerPage);
  }, [filteredCourses, currentPage]);

  const toggleCategory = (cat: CourseCategory) => {
    setFilters((prev) => {
      const exists = prev.categories.includes(cat);
      return {
        ...prev,
        categories: exists ? prev.categories.filter((c) => c !== cat) : [...prev.categories, cat],
      };
    });
    setCurrentPage(1);
  };

  const toggleLevel = (lvl: CourseLevel) => {
    setFilters((prev) => {
      const exists = prev.levels.includes(lvl);
      return {
        ...prev,
        levels: exists ? prev.levels.filter((l) => l !== lvl) : [...prev.levels, lvl],
      };
    });
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setFilters({
      categories: [],
      levels: [],
      minPrice: 0,
      maxPrice: 200,
      searchQuery: '',
      sortBy: 'recommended',
    });
    onSearchChange('');
    setCurrentPage(1);
  };

  return (
    <div className="bg-[#f9f9f9] min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Mobile Filter Toggle Button */}
        <div className="lg:hidden flex items-center justify-between mb-6 bg-white p-4 rounded-xl border border-gray-200 shadow-2xs">
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="flex items-center gap-2 text-sm font-semibold text-gray-800"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#004f8f]" />
            <span>Bộ Lọc Khóa Học ({filters.categories.length + filters.levels.length})</span>
          </button>

          {(filters.categories.length > 0 || filters.levels.length > 0 || searchQuery) && (
            <button
              onClick={resetFilters}
              className="text-xs text-[#004f8f] font-medium hover:underline flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> Xóa bộ lọc
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sidebar Filters Panel (Matching Image #2) */}
          <aside
            className={`lg:col-span-3 bg-white p-6 rounded-2xl border border-gray-200/90 shadow-2xs ${
              mobileFilterOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
              <h3 className="text-lg font-bold text-gray-900">Filters</h3>
              {(filters.categories.length > 0 || filters.levels.length > 0 || filters.maxPrice < 200) && (
                <button
                  onClick={resetFilters}
                  className="text-xs text-gray-500 hover:text-[#004f8f] transition-colors font-medium cursor-pointer"
                >
                  Reset All
                </button>
              )}
            </div>

            {/* Categories */}
            <div className="mb-6 pb-6 border-b border-gray-100">
              <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-3">
                Categories
              </h4>
              <div className="space-y-2.5">
                {(['Word', 'Excel', 'PowerPoint', 'Outlook'] as CourseCategory[]).map((cat) => {
                  const isChecked = filters.categories.includes(cat);
                  return (
                    <label
                      key={cat}
                      className="flex items-center justify-between text-sm text-gray-700 hover:text-gray-900 cursor-pointer select-none"
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleCategory(cat)}
                          className="w-4 h-4 rounded border-gray-300 text-[#004f8f] focus:ring-[#004f8f] cursor-pointer"
                        />
                        <span className={isChecked ? 'font-semibold text-[#004f8f]' : ''}>{cat}</span>
                      </div>
                      <span className="text-xs text-gray-400 font-medium">({categoryCounts[cat] || 0})</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Level */}
            <div className="mb-6 pb-6 border-b border-gray-100">
              <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-3">
                Level
              </h4>
              <div className="space-y-2.5">
                {(['Associate', 'Expert'] as CourseLevel[]).map((lvl) => {
                  const isChecked = filters.levels.includes(lvl);
                  return (
                    <label
                      key={lvl}
                      className="flex items-center justify-between text-sm text-gray-700 hover:text-gray-900 cursor-pointer select-none"
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleLevel(lvl)}
                          className="w-4 h-4 rounded border-gray-300 text-[#004f8f] focus:ring-[#004f8f] cursor-pointer"
                        />
                        <span className={isChecked ? 'font-semibold text-[#004f8f]' : ''}>{lvl}</span>
                      </div>
                      <span className="text-xs text-gray-400 font-medium">({levelCounts[lvl] || 0})</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Price Range Slider */}
            <div className="mb-2">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider">
                  Price Range
                </h4>
                <span className="text-xs font-bold text-[#004f8f]">
                  ${filters.minPrice} - ${filters.maxPrice}+
                </span>
              </div>

              <input
                type="range"
                min="0"
                max="200"
                step="10"
                value={filters.maxPrice}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))
                }
                className="w-full accent-[#004f8f] cursor-pointer h-1.5 bg-gray-200 rounded-lg appearance-none"
              />

              <div className="flex justify-between text-xs text-gray-400 font-medium mt-2">
                <span>Free</span>
                <span>$200+</span>
              </div>
            </div>
          </aside>

          {/* Main Course Content Area */}
          <main className="lg:col-span-9">
            
            {/* Catalog Top Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                  Available Courses
                </h1>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  Hiển thị {filteredCourses.length} khóa học MOS phù hợp
                </p>
              </div>

              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <span className="text-xs sm:text-sm text-gray-600 font-medium whitespace-nowrap">Sort by:</span>
                <select
                  value={filters.sortBy}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      sortBy: e.target.value as FilterState['sortBy'],
                    }))
                  }
                  className="bg-white border border-gray-300 text-gray-800 text-xs sm:text-sm rounded-lg px-3 py-2 focus:outline-hidden focus:border-[#004f8f] shadow-2xs font-medium cursor-pointer"
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="popular">Most Popular</option>
                </select>
              </div>
            </div>

            {/* Course Cards Grid */}
            {paginatedCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedCourses.map((course) => (
                  <div
                    key={course.id}
                    className="bg-white rounded-2xl border border-gray-200/90 overflow-hidden shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                    onClick={() => onSelectCourse(course)}
                  >
                    <div>
                      {/* Image container */}
                      <div className="relative h-44 overflow-hidden bg-gray-100">
                        <img
                          src={course.image}
                          alt={course.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-3 right-3 bg-white/95 text-gray-900 text-xs font-bold px-2.5 py-0.5 rounded-md shadow-xs">
                          {course.level}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="p-5">
                        <div className="flex items-center justify-between text-xs mb-2">
                          <span className="text-[#004f8f] font-bold uppercase tracking-wider">
                            {course.category}
                          </span>
                          <div className="text-right">
                            <div className="text-sm font-black text-[#006e06]">
                              {new Intl.NumberFormat('vi-VN').format(course.priceVnd || (course.price * 10000 > 100000 ? course.price * 10000 : 998000))} VNĐ
                            </div>
                            <div className="text-[10px] text-gray-400 font-medium">~${course.price} USD</div>
                          </div>
                        </div>

                        <h2 className="text-base font-bold text-gray-900 group-hover:text-[#004f8f] transition-colors line-clamp-2 leading-snug">
                          {course.title}
                        </h2>

                        <p className="text-xs text-gray-600 mt-2 line-clamp-2 leading-relaxed">
                          {course.description}
                        </p>

                        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100">
                          <img
                            src={course.instructor.avatar}
                            alt={course.instructor.name}
                            className="w-6 h-6 rounded-full object-cover"
                          />
                          <span className="text-xs font-medium text-gray-700">
                            {course.instructor.name}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Footer rating & students */}
                    <div className="px-5 pb-5 pt-2 flex items-center justify-between text-xs text-gray-500 border-t border-gray-50">
                      <div className="flex items-center gap-1 font-semibold text-amber-500">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{course.rating}</span>
                        <span className="text-gray-400 font-normal">
                          ({course.reviewsCount >= 1000 ? `${(course.reviewsCount / 1000).toFixed(1)}k` : course.reviewsCount})
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-500 font-medium">
                        <Users className="w-3.5 h-3.5" />
                        <span>{course.studentsCount.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center my-6">
                <Search className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-gray-800">Không tìm thấy khóa học nào</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Vui lòng thử thay đổi từ khóa tìm kiếm hoặc bỏ lọc danh mục.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-4 px-4 py-2 bg-[#004f8f] text-white text-xs font-medium rounded-lg hover:bg-[#003b6d] transition-colors"
                >
                  Bỏ tất cả bộ lọc
                </button>
              </div>
            )}

            {/* Pagination Component matching Image #2: < 1 2 3 ... 12 > */}
            {totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-2 text-sm font-medium">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pageNum = idx + 1;
                  const isActive = currentPage === pageNum;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-9 h-9 flex items-center justify-center rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#004f8f] text-white shadow-xs'
                          : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

          </main>
        </div>
      </div>
    </div>
  );
};
